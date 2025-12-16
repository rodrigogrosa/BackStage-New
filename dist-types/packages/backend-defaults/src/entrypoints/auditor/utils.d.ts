import type { Config } from '@backstage/config';
/**
 * Gets the `backend.auditor.severityLogLevelMappings` configuration.
 *
 * @param config - The root Backstage {@link @backstage/config#Config} object.
 * @returns The validated severity-to-log-level mappings.
 * @throws error - {@link @backstage/errors#InputError} if the mapping configuration is invalid.
 */
export declare function getSeverityLogLevelMappings(config: Config): Required<Partial<Record<"medium" | "high" | "low" | "critical", "error" | "info" | "debug" | "warn">>>;
