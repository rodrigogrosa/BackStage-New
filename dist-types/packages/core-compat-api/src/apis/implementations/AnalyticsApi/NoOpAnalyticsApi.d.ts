import { AnalyticsApi, AnalyticsEvent } from '@backstage/core-plugin-api';
import { AnalyticsApi as NewAnalyicsApi, AnalyticsEvent as NewAnalyicsEvent } from '@backstage/frontend-plugin-api';
/**
 * Base implementation for the AnalyticsApi that does nothing.
 *
 * @public
 */
export declare class NoOpAnalyticsApi implements AnalyticsApi, NewAnalyicsApi {
    captureEvent(_event: AnalyticsEvent | NewAnalyicsEvent): void;
}
