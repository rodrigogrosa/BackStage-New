import { SchemaInfo } from './types';
export declare function generateSqlReport(options: {
    reportName: string;
    failedDownMigration?: string;
    schemaInfo: SchemaInfo;
}): string;
