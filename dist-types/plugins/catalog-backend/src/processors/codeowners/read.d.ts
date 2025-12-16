import { ScmIntegration } from '@backstage/integration';
import 'core-js/features/promise';
import { UrlReaderService } from '@backstage/backend-plugin-api';
export declare function readCodeOwners(reader: UrlReaderService, sourceUrl: string, codeownersPaths: string[]): Promise<string | undefined>;
export declare function findCodeOwnerByTarget(reader: UrlReaderService, targetUrl: string, scmIntegration: ScmIntegration): Promise<string | undefined>;
