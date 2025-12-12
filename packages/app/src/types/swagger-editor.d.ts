declare module 'swagger-editor' {
  type SwaggerEditorConfig = {
    dom_id?: string;
    domNode?: Element;
    layout?: string;
    spec?: unknown;
    url?: string;
    supportedSubmitMethods?: string[];
  };

  type SwaggerEditorInstance = {
    cleanup?: () => void;
  };

  export default function SwaggerEditor(
    config: SwaggerEditorConfig,
  ): SwaggerEditorInstance;
}
