import { ApiEntity } from '@backstage/catalog-model';
import { TableColumn } from '@backstage/core-components';
import { TranslationFunction } from '@backstage/core-plugin-api/alpha';
import { apiDocsTranslationRef } from '../../translation';
export declare function createSpecApiTypeColumn(t: TranslationFunction<typeof apiDocsTranslationRef.T>): TableColumn<ApiEntity>;
export declare const getApiEntityColumns: (t: TranslationFunction<typeof apiDocsTranslationRef.T>) => TableColumn<ApiEntity>[];
