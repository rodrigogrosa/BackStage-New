import { AlertApi, AlertMessage } from '@backstage/core-plugin-api';
import { Observable } from '@backstage/types';
/**
 * Base implementation for the AlertApi that simply forwards alerts to consumers.
 *
 * Recent alerts are buffered and replayed to new subscribers to prevent
 * missing alerts that were posted before subscription.
 *
 * @public
 */
export declare class AlertApiForwarder implements AlertApi {
    private readonly subject;
    private readonly recentAlerts;
    private readonly maxBufferSize;
    post(alert: AlertMessage): void;
    alert$(): Observable<AlertMessage>;
}
