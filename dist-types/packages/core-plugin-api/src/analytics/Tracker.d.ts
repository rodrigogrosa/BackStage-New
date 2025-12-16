import { AnalyticsApi, AnalyticsEventAttributes, AnalyticsTracker } from '../apis';
import { AnalyticsContextValue } from './types';
/**
 * Internal-only event representing when a routable extension is rendered.
 */
export declare const routableExtensionRenderedEvent = "_ROUTABLE-EXTENSION-RENDERED";
export declare class Tracker implements AnalyticsTracker {
    private readonly analyticsApi;
    private context;
    constructor(analyticsApi: AnalyticsApi, context?: AnalyticsContextValue);
    setContext(context: AnalyticsContextValue): void;
    captureEvent(action: string, subject: string, { value, attributes, }?: {
        value?: number;
        attributes?: AnalyticsEventAttributes;
    }): void;
}
