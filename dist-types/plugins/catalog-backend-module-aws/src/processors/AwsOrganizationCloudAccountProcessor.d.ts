import { Config } from '@backstage/config';
import { CatalogProcessor, CatalogProcessorEmit } from '@backstage/plugin-catalog-node';
import { LocationSpec } from '@backstage/plugin-catalog-common';
import { LoggerService } from '@backstage/backend-plugin-api';
/**
 * A processor for ingesting AWS Accounts from AWS Organizations.
 *
 * If custom authentication is needed, it can be achieved by configuring the
 * global AWS.credentials object.
 *
 * @public
 */
export declare class AwsOrganizationCloudAccountProcessor implements CatalogProcessor {
    private readonly credProvider;
    private readonly organizations;
    private readonly logger;
    static fromConfig(config: Config, options: {
        logger: LoggerService;
    }): Promise<AwsOrganizationCloudAccountProcessor>;
    private constructor();
    getProcessorName(): string;
    readLocation(location: LocationSpec, _optional: boolean, emit: CatalogProcessorEmit): Promise<boolean>;
    private normalizeName;
    private normalizeAccountStatus;
    private extractInformationFromArn;
    private getAwsAccounts;
    private mapAccountToComponent;
}
