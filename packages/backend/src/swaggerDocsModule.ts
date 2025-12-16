import express from 'express';
import path from 'path';
import { promises as fs } from 'fs';
import yaml from 'js-yaml';
import { CatalogClient } from '@backstage/catalog-client';
import {
  LoggerService,
  coreServices,
  createBackendModule,
} from '@backstage/backend-plugin-api';
import type { Location } from '@backstage/catalog-client';
import { NotFoundError } from '@backstage/errors';

const DOCUMENTS_DIR = path.resolve(__dirname, '../../..', 'documents');
const MANIFEST_FILE = path.join(DOCUMENTS_DIR, '.swagger-docs.json');

const SWAGGER_UI_JS =
  'https://unpkg.com/swagger-ui-dist/swagger-ui-bundle.js';
const SWAGGER_UI_PRESET =
  'https://unpkg.com/swagger-ui-dist/swagger-ui-standalone-preset.js';
const SWAGGER_UI_CSS = 'https://unpkg.com/swagger-ui-dist/swagger-ui.css';

export type DocumentMetadata = {
  title: string;
  owner: string;
  system?: string;
  description?: string;
  lifecycle?: string;
};

export type DocumentSummary = DocumentMetadata & {
  slug: string;
  path: string;
};

type ManifestEntry = {
  slug: string;
  catalogInfoPath: string;
  locationId?: string;
};

type SaveDocumentOptions = {
  mode: 'create' | 'update';
  slug: string;
  spec: string;
  metadata: DocumentMetadata;
};

class SwaggerDocsService {
  private readonly catalogClient: CatalogClient;
  private readonly logger: LoggerService;
  private manifest: ManifestEntry[] = [];

  constructor(options: { catalogClient: CatalogClient; logger: LoggerService }) {
    this.catalogClient = options.catalogClient;
    this.logger = options.logger;
  }

  async bootstrap() {
    await fs.mkdir(DOCUMENTS_DIR, { recursive: true });
    this.manifest = await this.loadManifest();
    await this.syncManifestWithDisk();
  }

  async listDocuments(): Promise<DocumentSummary[]> {
    const slugs = await this.listDirectories();
    const docs: DocumentSummary[] = [];

    for (const slug of slugs) {
      const metadata = await this.readCatalogInfo(slug);
      if (metadata) {
        docs.push({
          slug,
          path: path.join(DOCUMENTS_DIR, slug),
          ...metadata,
        });
      }
    }

    return docs.sort((a, b) => a.title.localeCompare(b.title));
  }

  async saveDocument(options: SaveDocumentOptions): Promise<DocumentSummary> {
    const slug = options.slug;
    const targetFolder = path.join(DOCUMENTS_DIR, slug);
    const docsFolder = path.join(targetFolder, 'docs');
    const specPath = path.join(docsFolder, 'swagger.yaml');
    const mkdocsPath = path.join(targetFolder, 'mkdocs.yml');
    const indexPath = path.join(docsFolder, 'index.md');
    const catalogInfoPath = path.join(targetFolder, 'catalog-info.yaml');

    const exists = await this.pathExists(targetFolder);
    if (options.mode === 'create' && exists) {
      throw new Error(
        `Já existe um documento criado para o identificador "${slug}".`,
      );
    }
    if (options.mode === 'update' && !exists) {
      throw new Error(
        `Não foi possível localizar o documento "${slug}" para atualização.`,
      );
    }

    await fs.mkdir(docsFolder, { recursive: true });
    await fs.writeFile(specPath, options.spec, 'utf8');
    await fs.writeFile(
      mkdocsPath,
      this.renderMkdocsYaml(options.metadata.title),
      'utf8',
    );
    await fs.writeFile(
      indexPath,
      this.renderIndexMarkdown(options.metadata),
      'utf8',
    );
    await fs.writeFile(
      catalogInfoPath,
      this.renderCatalogInfo(slug, options.metadata),
      'utf8',
    );

    const entry = this.upsertManifestEntry(slug, catalogInfoPath);
    await this.ensureLocation(entry);
    await this.saveManifest();

    const summary = await this.readCatalogInfo(slug);
    if (!summary) {
      throw new Error('Falha ao ler o catalog-info recém-criado.');
    }

    return {
      slug,
      path: path.join(DOCUMENTS_DIR, slug),
      ...summary,
    };
  }

  private upsertManifestEntry(slug: string, catalogInfoPath: string) {
    const existing = this.manifest.find(entry => entry.slug === slug);
    if (existing) {
      existing.catalogInfoPath = catalogInfoPath;
      return existing;
    }

    const entry: ManifestEntry = { slug, catalogInfoPath };
    this.manifest.push(entry);
    return entry;
  }

  private async syncManifestWithDisk() {
    const slugs = await this.listDirectories();
    const updatedManifest = this.manifest.filter(entry =>
      slugs.includes(entry.slug),
    );

    for (const slug of slugs) {
      if (!updatedManifest.some(entry => entry.slug === slug)) {
        updatedManifest.push({
          slug,
          catalogInfoPath: path.join(DOCUMENTS_DIR, slug, 'catalog-info.yaml'),
        });
      }
    }

    this.manifest = updatedManifest;
    await this.ensureLocations();
    await this.saveManifest();
  }

  private async ensureLocations() {
    let changed = false;
    for (const entry of this.manifest) {
      const exists = await this.locationStillExists(entry);
      if (!exists) {
        entry.locationId = await this.registerLocation(entry.catalogInfoPath);
        changed = true;
      }
    }
    if (changed) {
      await this.saveManifest();
    }
  }

  private async ensureLocation(entry: ManifestEntry) {
    const exists = await this.locationStillExists(entry);
    if (!exists) {
      entry.locationId = await this.registerLocation(entry.catalogInfoPath);
    }
  }

  private async locationStillExists(entry: ManifestEntry) {
    if (!entry.locationId) {
      return false;
    }

    try {
      await this.catalogClient.getLocationById(entry.locationId, {
        token: await this.getToken(),
      });
      return true;
    } catch (error) {
      if (error instanceof NotFoundError) {
        return false;
      }
      this.logger.warn(
        `Erro ao verificar localização ${entry.locationId}: ${error}`,
      );
      return false;
    }
  }

  private async registerLocation(target: string): Promise<Location['id']> {
    const token = await this.getToken();
    const response = await this.catalogClient.addLocation(
      {
        type: 'file',
        target,
      },
      token ? { token } : undefined,
    );
    return response.location.id;
  }

  private async loadManifest(): Promise<ManifestEntry[]> {
    if (!(await this.pathExists(MANIFEST_FILE))) {
      return [];
    }
    try {
      const raw = await fs.readFile(MANIFEST_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed as ManifestEntry[];
      }
      return [];
    } catch (error) {
      this.logger.warn(
        `Não foi possível interpretar o manifesto de Swagger Docs: ${error}`,
      );
      return [];
    }
  }

  private async saveManifest() {
    await fs.writeFile(
      MANIFEST_FILE,
      JSON.stringify(this.manifest, null, 2),
      'utf8',
    );
  }

  private async listDirectories(): Promise<string[]> {
    const entries = await fs.readdir(DOCUMENTS_DIR, { withFileTypes: true });
    const directories: string[] = [];

    for (const entry of entries) {
      if (entry.isDirectory()) {
        const catalogInfoPath = path.join(
          DOCUMENTS_DIR,
          entry.name,
          'catalog-info.yaml',
        );
        if (await this.pathExists(catalogInfoPath)) {
          directories.push(entry.name);
        }
      }
    }

    return directories;
  }

  private async readCatalogInfo(
    slug: string,
  ): Promise<DocumentMetadata | undefined> {
    try {
      const raw = await fs.readFile(
        path.join(DOCUMENTS_DIR, slug, 'catalog-info.yaml'),
        'utf8',
      );
      const data = yaml.load(raw) as any;
      if (!data || typeof data !== 'object') {
        return undefined;
      }
      return {
        title: data.metadata?.title ?? slug,
        owner: data.spec?.owner ?? 'unknown',
        system: data.spec?.system,
        description: data.metadata?.description,
        lifecycle: data.spec?.lifecycle,
      };
    } catch (error) {
      this.logger.warn(
        `Não foi possível ler metadata do documento ${slug}: ${error}`,
      );
      return undefined;
    }
  }

  private renderMkdocsYaml(title: string): string {
    return `site_name: ${escapeYamlValue(title)}
nav:
  - API: index.md
plugins:
  - techdocs-core
extra_javascript:
  - ${SWAGGER_UI_JS}
  - ${SWAGGER_UI_PRESET}
extra_css:
  - ${SWAGGER_UI_CSS}
markdown_extensions:
  - admonition
  - codehilite
  - toc:
      permalink: true
`;
  }

  private renderIndexMarkdown(metadata: DocumentMetadata): string {
    const description = metadata.description?.trim().length
      ? metadata.description.trim()
      : 'Documentação gerada automaticamente a partir do Swagger.';

    return `# ${metadata.title}

${description}

<div id="swagger-ui"></div>
<script>
  window.addEventListener('load', () => {
    // eslint-disable-next-line no-undef
    SwaggerUIBundle({
      url: 'swagger.yaml',
      dom_id: '#swagger-ui',
      presets: [SwaggerUIBundle.presets.apis, SwaggerUIStandalonePreset],
      layout: 'BaseLayout',
    });
  });
</script>
`;
  }

  private renderCatalogInfo(slug: string, metadata: DocumentMetadata): string {
    const descriptionBlock = metadata.description
      ? `  description: |\n${indent(metadata.description, 4)}\n`
      : '';
    const systemBlock = metadata.system
      ? `  system: ${escapeYamlValue(metadata.system)}\n`
      : '';

    return `apiVersion: backstage.io/v1alpha1
kind: Component
metadata:
  name: ${slug}
  title: ${escapeYamlValue(metadata.title)}
${descriptionBlock}  annotations:
    backstage.io/techdocs-ref: dir:.
spec:
  type: documentation
  owner: ${escapeYamlValue(metadata.owner)}
${systemBlock}  lifecycle: ${escapeYamlValue(
      metadata.lifecycle ?? 'experimental',
    )}
`;
  }

  private async pathExists(target: string) {
    try {
      await fs.stat(target);
      return true;
    } catch {
      return false;
    }
  }

  private async getToken(): Promise<string | undefined> {
    return undefined;
  }
}

const escapeYamlValue = (value: string) =>
  `'${value.replaceAll("'", "''")}'`;

const indent = (value: string, spaces: number) => {
  const pad = ' '.repeat(spaces);
  return value
    .split('\n')
    .map(line => `${pad}${line}`)
    .join('\n');
};

const slugify = (value: string) =>
  value
    .normalize('NFKD')
    .replaceAll(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, '-')
    .replaceAll(/(?:^-+)|(?:-+$)/g, '')
    .slice(0, 60) || 'documento';

const createSwaggerDocsRouter = (options: {
  service: SwaggerDocsService;
  logger: LoggerService;
}) => {
  const router = express.Router();
  router.use(express.json({ limit: '2mb' }));

  router.get('/', async (_req, res) => {
    const documents = await options.service.listDocuments();
    res.json({ documents });
  });

  router.post('/', async (req, res) => {
    const { mode, spec, metadata } = req.body ?? {};

    if (mode !== 'create' && mode !== 'update') {
      return res.status(400).json({
        error: 'Modo inválido. Utilize "create" ou "update".',
      });
    }
    if (typeof spec !== 'string' || !spec.trim()) {
      return res
        .status(400)
        .json({ error: 'O conteúdo do Swagger é obrigatório.' });
    }
    if (!metadata || typeof metadata.title !== 'string') {
      return res.status(400).json({
        error: 'O campo "title" é obrigatório no metadata.',
      });
    }
    if (typeof metadata.owner !== 'string' || !metadata.owner.trim()) {
      return res.status(400).json({
        error: 'Informe o owner responsável pelo documento.',
      });
    }

    const slugValue =
      mode === 'create'
        ? metadata.slug ?? metadata.folder ?? metadata.title
        : metadata.slug ?? metadata.folder;

    if (!slugValue || typeof slugValue !== 'string') {
      return res.status(400).json({
        error: 'Informe o identificador (slug) do documento.',
      });
    }

    const slug = slugify(slugValue);

    try {
      const summary = await options.service.saveDocument({
        mode,
        slug,
        spec,
        metadata: {
          title: metadata.title,
          owner: metadata.owner,
          system: metadata.system,
          description: metadata.description,
          lifecycle: metadata.lifecycle,
        },
      });
      return res.status(200).json({ document: summary });
    } catch (error) {
      options.logger.error(`Falha ao salvar Swagger: ${error}`);
      return res.status(500).json({
        error:
          error instanceof Error
            ? error.message
            : 'Erro inesperado ao salvar o documento.',
      });
    }
  });

  return router;
};

export const swaggerDocsModule = createBackendModule({
  pluginId: 'app',
  moduleId: 'swagger-docs',
  register(env) {
    env.registerInit({
      deps: {
        logger: coreServices.logger,
        httpRouter: coreServices.httpRouter,
        discovery: coreServices.discovery,
      },
      async init({ logger, httpRouter, discovery }) {
        const catalogClient = new CatalogClient({ discoveryApi: discovery });
        const service = new SwaggerDocsService({ catalogClient, logger });
        await service.bootstrap();

        const router = express.Router();
        router.use('/swagger-docs',
          createSwaggerDocsRouter({ service, logger }),
        );
        httpRouter.use(router);
      },
    });
  },
});

export default swaggerDocsModule;
