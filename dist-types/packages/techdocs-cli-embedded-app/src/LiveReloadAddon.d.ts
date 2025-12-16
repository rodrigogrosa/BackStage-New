interface TechDocsLiveReloadProps {
    /** Whether to enable livereload (default: true in development) */
    enabled?: boolean;
}
/**
 * LiveReload addon for Techdocs CLI.
 *
 * Support mkdocs built-in livereload, in a TechDocs CLI preview environment.
 * See https://github.com/backstage/backstage/issues/30514 for more details.
 */
export declare const TechDocsLiveReload: ({ enabled, }: TechDocsLiveReloadProps) => null;
export {};
