import { LocationSpec } from '@backstage/plugin-catalog-common';
import { CatalogProcessor, CatalogProcessorCache, CatalogProcessorEmit, CatalogProcessorParser } from '@backstage/plugin-catalog-node';
import { LoggerService, UrlReaderService } from '@backstage/backend-plugin-api';
/** @public */
export declare class UrlReaderProcessor implements CatalogProcessor {
    #private;
    private readonly options;
    constructor(options: {
        reader: UrlReaderService;
        logger: LoggerService;
    });
    getProcessorName(): string;
    readLocation(location: LocationSpec, optional: boolean, emit: CatalogProcessorEmit, parser: CatalogProcessorParser, cache: CatalogProcessorCache): Promise<boolean>;
    private doRead;
}
