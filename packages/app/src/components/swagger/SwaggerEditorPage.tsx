import { useCallback, useEffect, useState } from 'react';
import {
  Button,
  CircularProgress,
  Grid,
  InputAdornment,
  makeStyles,
  Paper,
  TextField,
  Typography,
} from '@material-ui/core';
import RefreshIcon from '@material-ui/icons/Refresh';
import CloudDownloadIcon from '@material-ui/icons/CloudDownload';
import SaveAltIcon from '@material-ui/icons/SaveAlt';
import { Alert } from '@material-ui/lab';
import {
  Content,
  ContentHeader,
  Page,
  SupportButton,
} from '@backstage/core-components';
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
}));

type SwaggerSpec = string | Record<string, unknown>;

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
    return rawSpec;
  } catch (error) {
    assertError(error);
    return rawSpec;
  }
};

export const SwaggerEditorPage = () => {
  const classes = useStyles();
  const [editorValue, setEditorValue] = useState(defaultSpec);
  const [previewSpec, setPreviewSpec] = useState<SwaggerSpec>(() =>
    getParsedSpec(defaultSpec),
  );
  const [parseError, setParseError] = useState<string | null>(null);
  const [remoteUrl, setRemoteUrl] = useState('');
  const [remoteError, setRemoteError] = useState<string | null>(null);
  const [isLoadingRemote, setIsLoadingRemote] = useState(false);

  useEffect(() => {
    try {
      const parsed = YAML.load(editorValue);
      if (parsed && typeof parsed === 'object') {
        setPreviewSpec(parsed as Record<string, unknown>);
      } else {
        setPreviewSpec(editorValue);
      }
      setParseError(null);
    } catch (error) {
      setPreviewSpec(editorValue);
      setParseError(
        error instanceof Error ? error.message : 'Erro ao interpretar o YAML.',
      );
    }
  }, [editorValue]);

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

  return (
    <Page themeId="tool">
      <Content>
        <ContentHeader title="Swagger Editor">
          <SupportButton>
            Utilize este editor para prototipar ou revisar especificações OpenAPI
            diretamente no OneMind. Os arquivos não são salvos automaticamente;
            use a importação por URL ou faça o download do YAML quando finalizar.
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
              </div>
            </Grid>
          </Grid>
          <div className={classes.alertStack}>
            {remoteError && <Alert severity="error">{remoteError}</Alert>}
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
                  <SwaggerUI
                    spec={previewSpec}
                    docExpansion="list"
                    defaultModelsExpandDepth={1}
                  />
                </div>
              </Paper>
            </Grid>
          </Grid>
        </div>
      </Content>
    </Page>
  );
};
