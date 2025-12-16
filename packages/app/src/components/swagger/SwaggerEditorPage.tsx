import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  Grid,
  InputAdornment,
  InputLabel,
  makeStyles,
  MenuItem,
  Paper,
  Radio,
  RadioGroup,
  Select,
  TextField,
  Typography,
} from '@material-ui/core';
import RefreshIcon from '@material-ui/icons/Refresh';
import CloudDownloadIcon from '@material-ui/icons/CloudDownload';
import SaveAltIcon from '@material-ui/icons/SaveAlt';
import MenuBookIcon from '@material-ui/icons/MenuBook';
import { Alert } from '@material-ui/lab';
import {
  Content,
  ContentHeader,
  Page,
  SupportButton,
} from '@backstage/core-components';
import { discoveryApiRef, fetchApiRef, useApi } from '@backstage/core-plugin-api';
import { assertError } from '@backstage/errors';
import Editor from '@monaco-editor/react';
import SwaggerUI from 'swagger-ui-react';
import 'swagger-ui-react/swagger-ui.css';
import YAML from 'js-yaml';

const useStyles = makeStyles(theme => ({
  controls: {
    marginBottom: theme.spacing(2),
  },
  buttonsRow: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: theme.spacing(1),
    flexWrap: 'wrap',
  },
  splitView: {
    height: 'calc(100vh - 260px)',
    minHeight: 600,
  },
  fullHeight: {
    height: '100%',
  },
  editorPaper: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  editorContainer: {
    flex: 1,
    minHeight: 0,
    borderTop: `1px solid ${theme.palette.divider}`,
  },
  previewPaper: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  panelTitle: {
    padding: theme.spacing(1.5, 2),
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  swaggerContainer: {
    flex: 1,
    minHeight: 0,
    overflow: 'auto',
    borderTop: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.default,
    '& .swagger-ui': {
      padding: theme.spacing(2),
    },
  },
  alertStack: {
    marginTop: theme.spacing(1),
    '& > * + *': {
      marginTop: theme.spacing(1),
    },
  },
  inlineAlert: {
    margin: theme.spacing(0, 2, 2),
  },
  helperText: {
    margin: theme.spacing(0, 2, 2),
  },
  emptyPreview: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    padding: theme.spacing(3),
    textAlign: 'center',
    color: theme.palette.text.secondary,
  },
  modalField: {
    marginBottom: theme.spacing(2),
  },
  modalSection: {
    marginBottom: theme.spacing(3),
  },
  modalRadioGroup: {
    marginBottom: theme.spacing(1),
  },
}));

type SwaggerSpec = Record<string, unknown> | null;

type ExistingDocument = {
  slug: string;
  title: string;
  owner: string;
  system?: string;
  description?: string;
  lifecycle?: string;
};

type FormState = {
  title: string;
  owner: string;
  system: string;
  description: string;
  lifecycle: string;
  slug: string;
  selectedSlug: string;
};

const defaultSpec = `openapi: 3.0.0
info:
  title: OneMind API
  version: 1.0.0
  description: |
    Modelo inicial para começar a desenhar contratos no Swagger Editor.
servers:
  - url: https://api.onemind.example.com
paths:
  /saude:
    get:
      summary: Verificar status do serviço
      responses:
        '200':
          description: Serviço operacional
          content:
            application/json:
              schema:
                type: object
                properties:
                  status:
                    type: string
                    example: ok
`;

const getParsedSpec = (rawSpec: string): SwaggerSpec => {
  try {
    const parsed = YAML.load(rawSpec);
    if (parsed && typeof parsed === 'object') {
      return parsed as Record<string, unknown>;
    }
    return null;
  } catch (error) {
    assertError(error);
    return null;
  }
};

const slugify = (value: string) =>
  value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);

export const SwaggerEditorPage = () => {
  const classes = useStyles();
  const fetchApi = useApi(fetchApiRef);
  const discoveryApi = useApi(discoveryApiRef);
  const [editorValue, setEditorValue] = useState(defaultSpec);
  const [previewSpec, setPreviewSpec] = useState<SwaggerSpec>(() =>
    getParsedSpec(defaultSpec),
  );
  const [parseError, setParseError] = useState<string | null>(null);
  const [remoteUrl, setRemoteUrl] = useState('');
  const [remoteError, setRemoteError] = useState<string | null>(null);
  const [isLoadingRemote, setIsLoadingRemote] = useState(false);
  const [documents, setDocuments] = useState<ExistingDocument[]>([]);
  const [isLoadingDocs, setIsLoadingDocs] = useState(false);
  const [saveMode, setSaveMode] = useState<'create' | 'update'>('create');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formState, setFormState] = useState<FormState>({
    title: '',
    owner: '',
    system: '',
    description: '',
    lifecycle: 'experimental',
    slug: '',
    selectedSlug: '',
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);

  useEffect(() => {
    try {
      const parsed = YAML.load(editorValue);
      if (parsed && typeof parsed === 'object') {
        setPreviewSpec(parsed as Record<string, unknown>);
        setParseError(null);
      } else {
        setPreviewSpec(null);
        setParseError(
          'O conteúdo fornecido não parece ser uma especificação OpenAPI válida.',
        );
      }
    } catch (error) {
      setPreviewSpec(null);
      setParseError(
        error instanceof Error ? error.message : 'Erro ao interpretar o YAML.',
      );
    }
  }, [editorValue]);

  const fetchDocuments = useCallback(async () => {
    setIsLoadingDocs(true);
    try {
      const baseUrl = await discoveryApi.getBaseUrl('app');
      const response = await fetchApi.fetch(`${baseUrl}/swagger-docs`);
      if (!response.ok) {
        throw new Error(`Falha ao buscar documentos: HTTP ${response.status}`);
      }
      const data = await response.json();
      setDocuments(data.documents ?? []);
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : 'Não foi possível carregar os documentos existentes.',
      );
    } finally {
      setIsLoadingDocs(false);
    }
  }, [discoveryApi, fetchApi]);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  const handleReset = useCallback(() => {
    setEditorValue(defaultSpec);
    setRemoteError(null);
    setParseError(null);
  }, []);

  const handleDownload = useCallback(() => {
    const blob = new Blob([editorValue], {
      type: 'text/yaml;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'swagger-spec.yaml';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }, [editorValue]);

  const handleImportFromUrl = useCallback(async () => {
    if (!remoteUrl) {
      return;
    }

    setIsLoadingRemote(true);
    setRemoteError(null);
    try {
      const response = await fetch(remoteUrl);
      if (!response.ok) {
        throw new Error(`Falha ao carregar: HTTP ${response.status}`);
      }
      const text = await response.text();
      setEditorValue(text);
    } catch (error) {
      setRemoteError(
        error instanceof Error
          ? error.message
          : 'Não foi possível carregar o conteúdo remoto.',
      );
    } finally {
      setIsLoadingRemote(false);
    }
  }, [remoteUrl]);

  const openSaveDialog = useCallback(
    (mode: 'create' | 'update') => {
      setSaveMode(mode);
      setSaveError(null);
      setDialogOpen(true);
      if (mode === 'create') {
        setFormState({
          title: '',
          owner: '',
          system: '',
          description: '',
          lifecycle: 'experimental',
          slug: '',
          selectedSlug: '',
        });
      } else {
        const first = documents[0];
        setFormState({
          title: first?.title ?? '',
          owner: first?.owner ?? '',
          system: first?.system ?? '',
          description: first?.description ?? '',
          lifecycle: first?.lifecycle ?? 'experimental',
          slug: first?.slug ?? '',
          selectedSlug: first?.slug ?? '',
        });
      }
    },
    [documents],
  );

  const closeDialog = useCallback(() => {
    setDialogOpen(false);
  }, []);

  const handleFormChange = useCallback(
    (field: keyof FormState, value: string) => {
      setFormState(prev => {
        if (field === 'title' && saveMode === 'create') {
          const autogenerated = slugify(value) || prev.slug;
          return { ...prev, title: value, slug: autogenerated };
        }
        if (field === 'slug') {
          return { ...prev, slug: slugify(value) };
        }
        return { ...prev, [field]: value };
      });
    },
    [saveMode],
  );

  const handleSelectExisting = useCallback(
    (slug: string) => {
      const doc = documents.find(item => item.slug === slug);
      setFormState(prev => ({
        ...prev,
        selectedSlug: slug,
        title: doc?.title ?? prev.title,
        owner: doc?.owner ?? prev.owner,
        system: doc?.system ?? prev.system,
        description: doc?.description ?? prev.description,
        lifecycle: doc?.lifecycle ?? prev.lifecycle,
      }));
    },
    [documents],
  );

  const canSubmit = useMemo(() => {
    if (saveMode === 'create') {
      return (
        Boolean(formState.title.trim()) &&
        Boolean(formState.owner.trim()) &&
        Boolean(formState.slug.trim())
      );
    }
    return (
      Boolean(formState.selectedSlug) &&
      Boolean(formState.title.trim()) &&
      Boolean(formState.owner.trim())
    );
  }, [formState, saveMode]);

  const handleSaveToTechDocs = useCallback(async () => {
    if (!canSubmit) {
      return;
    }
    setIsSaving(true);
    setSaveError(null);
    try {
      const payload = {
        mode: saveMode,
        spec: editorValue,
        metadata: {
          title: formState.title.trim(),
          owner: formState.owner.trim(),
          system: formState.system.trim() || undefined,
          description: formState.description.trim() || undefined,
          lifecycle: formState.lifecycle.trim() || 'experimental',
          slug:
            saveMode === 'create'
              ? formState.slug.trim()
              : formState.selectedSlug,
        },
      };

      const baseUrl = await discoveryApi.getBaseUrl('app');
      const response = await fetchApi.fetch(`${baseUrl}/swagger-docs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorPayload = await response.json().catch(() => undefined);
        throw new Error(errorPayload?.error ?? 'Falha ao salvar o documento.');
      }

      const data = await response.json();
      setSaveSuccess(
        `Documento "${data.document?.title ?? formState.title}" salvo com sucesso.`,
      );
      closeDialog();
      fetchDocuments();
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : 'Não foi possível salvar o Swagger no TechDocs.',
      );
    } finally {
      setIsSaving(false);
    }
  }, [canSubmit, closeDialog, discoveryApi, editorValue, fetchApi, fetchDocuments, formState, saveMode]);

  const documentsAvailable = documents.length > 0;

  return (
    <>
      <Page themeId="tool">
      <Content>
        <ContentHeader title="Swagger Editor">
          <SupportButton>
            Utilize este editor para prototipar ou revisar especificações OpenAPI
            diretamente no OneMind. Ao finalizar, salve o conteúdo como YAML,
            importe uma URL ou publique em TechDocs para disponibilizar o
            documento para toda a organização.
          </SupportButton>
        </ContentHeader>

        <div className={classes.controls}>
          <Grid container spacing={2} alignItems="flex-end">
            <Grid item xs={12} md={6}>
              <TextField
                label="Importar especificação por URL"
                placeholder="https://api.exemplo.com/openapi.yaml"
                value={remoteUrl}
                onChange={event => setRemoteUrl(event.target.value)}
                fullWidth
                variant="outlined"
                size="small"
                InputProps={{
                  endAdornment: isLoadingRemote ? (
                    <InputAdornment position="end">
                      <CircularProgress size={16} />
                    </InputAdornment>
                  ) : undefined,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <div className={classes.buttonsRow}>
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<CloudDownloadIcon />}
                  disabled={!remoteUrl || isLoadingRemote}
                  onClick={handleImportFromUrl}
                >
                  Carregar URL
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<SaveAltIcon />}
                  onClick={handleDownload}
                >
                  Baixar YAML
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<RefreshIcon />}
                  onClick={handleReset}
                >
                  Restaurar exemplo
                </Button>
                <Button
                  variant="contained"
                  color="secondary"
                  startIcon={<MenuBookIcon />}
                  onClick={() => openSaveDialog('create')}
                >
                  Salvar no TechDocs
                </Button>
              </div>
            </Grid>
          </Grid>
          <div className={classes.alertStack}>
            {remoteError && <Alert severity="error">{remoteError}</Alert>}
            {saveError && <Alert severity="error">{saveError}</Alert>}
            {saveSuccess && (
              <Alert severity="success" onClose={() => setSaveSuccess(null)}>
                {saveSuccess}
              </Alert>
            )}
          </div>
        </div>

        <div className={classes.splitView}>
          <Grid container spacing={2} className={classes.fullHeight}>
            <Grid item xs={12} md={6} className={classes.fullHeight}>
              <Paper className={classes.editorPaper} elevation={3}>
                <Typography variant="subtitle2" className={classes.panelTitle}>
                  YAML
                </Typography>
                <div className={classes.editorContainer}>
                  <Editor
                    language="yaml"
                    theme="vs-dark"
                    value={editorValue}
                    onChange={(value?: string) => setEditorValue(value ?? '')}
                    options={{
                      minimap: { enabled: false },
                      wordWrap: 'on',
                      automaticLayout: true,
                      fontSize: 14,
                    }}
                  />
                </div>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6} className={classes.fullHeight}>
              <Paper className={classes.previewPaper} elevation={3}>
                <Typography variant="subtitle2" className={classes.panelTitle}>
                  Pré-visualização
                </Typography>
                {parseError ? (
                  <Alert severity="warning" className={classes.inlineAlert}>
                    Erro ao interpretar o YAML. Ajuste o conteúdo para visualizar
                    novamente. Detalhes: {parseError}
                  </Alert>
                ) : (
                  <Typography
                    variant="body2"
                    color="textSecondary"
                    className={classes.helperText}
                  >
                    Pré-visualização atualizada automaticamente com base no
                    editor ao lado.
                  </Typography>
                )}
                <div className={classes.swaggerContainer}>
                  {previewSpec ? (
                    <SwaggerUI
                      spec={previewSpec}
                      docExpansion="list"
                      defaultModelsExpandDepth={1}
                    />
                  ) : (
                    <div className={classes.emptyPreview}>
                      <Typography variant="body2">
                        Forneça um conteúdo YAML OpenAPI válido para gerar a
                        pré-visualização.
                      </Typography>
                    </div>
                  )}
                </div>
              </Paper>
            </Grid>
          </Grid>
        </div>
      </Content>
    </Page>

    <Dialog open={dialogOpen} onClose={closeDialog} fullWidth maxWidth="sm">
      <DialogTitle>Salvar no TechDocs</DialogTitle>
      <DialogContent>
        <div className={classes.modalSection}>
          <Typography variant="subtitle2" className={classes.modalRadioGroup}>
            Destino do documento
          </Typography>
          <RadioGroup
            row
            value={saveMode}
            onChange={event => openSaveDialog(event.target.value as 'create' | 'update')}
          >
            <FormControlLabel
              value="create"
              control={<Radio color="primary" />}
              label="Criar novo"
            />
            <FormControlLabel
              value="update"
              control={<Radio color="primary" />}
              label="Atualizar existente"
              disabled={!documentsAvailable}
            />
          </RadioGroup>
          {saveMode === 'update' && !documentsAvailable && (
            <Alert severity="info">
              Nenhum documento cadastrado ainda. Crie um novo para começar.
            </Alert>
          )}
          {saveMode === 'update' && documentsAvailable && (
            <FormControl fullWidth className={classes.modalField}>
              <InputLabel id="swagger-document-select-label">
                Documento existente
              </InputLabel>
              <Select
                labelId="swagger-document-select-label"
                value={formState.selectedSlug}
                onChange={event => handleSelectExisting(event.target.value as string)}
              >
                {documents.map(doc => (
                  <MenuItem value={doc.slug} key={doc.slug}>
                    {doc.title} ({doc.slug})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
        </div>

        <TextField
          label="Título"
          required
          fullWidth
          className={classes.modalField}
          value={formState.title}
          onChange={event => handleFormChange('title', event.target.value)}
        />
        <TextField
          label="Owner"
          required
          fullWidth
          className={classes.modalField}
          value={formState.owner}
          onChange={event => handleFormChange('owner', event.target.value)}
          helperText="Informe o grupo ou squad responsável."
        />
        <TextField
          label="Sistema"
          fullWidth
          className={classes.modalField}
          value={formState.system}
          onChange={event => handleFormChange('system', event.target.value)}
        />
        <TextField
          label="Ciclo de vida"
          fullWidth
          className={classes.modalField}
          value={formState.lifecycle}
          onChange={event => handleFormChange('lifecycle', event.target.value)}
          helperText="Ex.: experimental, production, deprecated"
        />
        {saveMode === 'create' && (
          <TextField
            label="Pasta (slug)"
            required
            fullWidth
            className={classes.modalField}
            value={formState.slug}
            onChange={event => handleFormChange('slug', event.target.value)}
            helperText="Os arquivos serão salvos em documents/<slug>."
          />
        )}
        <TextField
          label="Descrição"
          fullWidth
          multiline
          minRows={3}
          className={classes.modalField}
          value={formState.description}
          onChange={event => handleFormChange('description', event.target.value)}
        />
        <Typography variant="body2" color="textSecondary">
          {isLoadingDocs
            ? 'Carregando documentos existentes...'
            : 'O conteúdo do editor será versionado dentro do diretório selecionado.'}
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={closeDialog}>Cancelar</Button>
        <Button
          color="primary"
          variant="contained"
          onClick={handleSaveToTechDocs}
          disabled={!canSubmit || isSaving || (saveMode === 'update' && !documentsAvailable)}
        >
          {isSaving ? 'Salvando...' : 'Salvar'}
        </Button>
      </DialogActions>
    </Dialog>
    </>
  );
};
