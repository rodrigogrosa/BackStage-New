import { Knex } from 'knex';
import type { DeferredEntity } from '@backstage/plugin-catalog-node';
import { Duration } from 'luxon';
import { IngestionRecord, IngestionRecordUpdate, IngestionUpsert, MarkRecord, MarkRecordInsert } from './tables';
export declare class IncrementalIngestionDatabaseManager {
    #private;
    private client;
    constructor(options: {
        client: Knex;
    });
    /**
     * Performs an update to the ingestion record with matching `id`.
     * @param options - IngestionRecordUpdate
     */
    updateIngestionRecordById(options: IngestionRecordUpdate): Promise<void>;
    /**
     * Performs an update to the ingestion record with matching provider name. Will only update active records.
     * @param provider - string
     * @param update - Partial<IngestionUpsertIFace>
     */
    updateIngestionRecordByProvider(provider: string, update: Partial<IngestionUpsert>): Promise<void>;
    /**
     * Performs an insert into the `ingestions` table with the supplied values.
     * @param record - IngestionUpsertIFace
     */
    insertIngestionRecord(record: IngestionUpsert): Promise<void>;
    private deleteMarkEntities;
    /**
     * Finds the current ingestion record for the named provider.
     * @param provider - string
     * @returns IngestionRecord | undefined
     */
    getCurrentIngestionRecord(provider: string): Promise<IngestionRecord | undefined>;
    /**
     * Finds the last ingestion record for the named provider.
     * @param provider - string
     * @returns IngestionRecord | undefined
     */
    getPreviousIngestionRecord(provider: string): Promise<IngestionRecord | undefined>;
    /**
     * Removes all entries from `ingestion_marks_entities`, `ingestion_marks`, and `ingestions`
     * for prior ingestions that completed (i.e., have a `completion_ticket` value other than 'open').
     * @param provider - string
     * @returns A count of deletions for each record type.
     */
    clearFinishedIngestions(provider: string): Promise<{
        deletions: {
            markEntitiesDeleted: number;
            marksDeleted: number;
            ingestionsDeleted: number;
        };
    }>;
    /**
     * Automatically cleans up duplicate ingestion records if they were accidentally created.
     * Any ingestion record where the `rest_completed_at` is null (meaning it is active) AND
     * the ingestionId is incorrect is a duplicate ingestion record.
     * @param ingestionId - string
     * @param provider - string
     */
    clearDuplicateIngestions(ingestionId: string, provider: string): Promise<void>;
    /**
     * This method fully purges and resets all ingestion records for the named provider, and
     * leaves it in a paused state.
     * @param provider - string
     * @returns Counts of all deleted ingestion records
     */
    purgeAndResetProvider(provider: string): Promise<{
        provider: string;
        ingestionsDeleted: number;
        marksDeleted: number;
        markEntitiesDeleted: number;
    }>;
    /**
     * This method is used to remove entity records from the ingestion_mark_entities
     * table by their entity reference.
     */
    deleteEntityRecordsByRef(entities: {
        entityRef: string;
    }[]): Promise<void>;
    /**
     * Creates a new ingestion record.
     * @param provider - string
     * @returns A new ingestion record
     */
    createProviderIngestionRecord(provider: string): Promise<{
        ingestionId: string;
        nextAction: string;
        attempts: number;
        nextActionAt: number;
    } | undefined>;
    /**
     * Computes which entities to remove, if any, at the end of a burst.
     * @param provider - string
     * @param ingestionId - string
     * @returns All entities to remove for this burst.
     */
    computeRemoved(provider: string, ingestionId: string): Promise<{
        total: number;
        removed: {
            entityRef: string;
        }[];
    }>;
    /**
     * Performs a lookup of all providers that have duplicate active ingestion records.
     * @returns An array of all duplicate active ingestions
     */
    healthcheck(): Promise<Pick<{
        id: string;
        provider_name: string;
    }, "id" | "provider_name">[]>;
    /**
     * Skips any wait time for the next action to run.
     * @param provider - string
     */
    triggerNextProviderAction(provider: string): Promise<void>;
    /**
     * Purges the following tables:
     * * `ingestions`
     * * `ingestion_marks`
     * * `ingestion_mark_entities`
     *
     * This function leaves the ingestions table with all providers in a paused state.
     * @returns Results from cleaning up all ingestion tables.
     */
    cleanupProviders(): Promise<{
        ingestionsDeleted: void;
        ingestionMarksDeleted: void;
        markEntitiesDeleted: void;
    }>;
    /**
     * Configures the current ingestion record to ingest a burst.
     * @param ingestionId - string
     */
    setProviderIngesting(ingestionId: string): Promise<void>;
    /**
     * Indicates the provider is currently ingesting a burst.
     * @param ingestionId - string
     */
    setProviderBursting(ingestionId: string): Promise<void>;
    /**
     * Finalizes the current ingestion record to indicate that the post-ingestion rest period is complete.
     * @param ingestionId - string
     */
    setProviderComplete(ingestionId: string): Promise<void>;
    /**
     * Marks ingestion as complete and starts the post-ingestion rest cycle.
     * @param ingestionId - string
     * @param restLength - Duration
     */
    setProviderResting(ingestionId: string, restLength: Duration): Promise<void>;
    /**
     * Marks ingestion as paused after a burst completes.
     * @param ingestionId - string
     */
    setProviderInterstitial(ingestionId: string): Promise<void>;
    /**
     * Starts the cancel process for the current ingestion.
     * @param ingestionId - string
     * @param message - string (optional)
     */
    setProviderCanceling(ingestionId: string, message?: string): Promise<void>;
    /**
     * Completes the cancel process and triggers a new ingestion.
     * @param ingestionId - string
     */
    setProviderCanceled(ingestionId: string): Promise<void>;
    /**
     * Configures the current ingestion to wait and retry, due to a data source error.
     * @param ingestionId - string
     * @param attempts - number
     * @param error - Error
     * @param backoffLength - number
     */
    setProviderBackoff(ingestionId: string, attempts: number, error: Error, backoffLength: number): Promise<void>;
    /**
     * Returns the last record from `ingestion_marks` for the supplied ingestionId.
     * @param ingestionId - string
     * @returns MarkRecord | undefined
     */
    getLastMark(ingestionId: string): Promise<MarkRecord | undefined>;
    /**
     * Returns the first record from `ingestion_marks` for the supplied ingestionId.
     * @param ingestionId - string
     * @returns MarkRecord | undefined
     */
    getFirstMark(ingestionId: string): Promise<MarkRecord | undefined>;
    getAllMarks(ingestionId: string): Promise<MarkRecord[]>;
    /**
     * Performs an insert into the `ingestion_marks` table with the supplied values.
     * @param options - MarkRecordInsert
     */
    createMark(options: MarkRecordInsert): Promise<void>;
    /**
     * Performs an upsert to the `ingestion_mark_entities` table for all deferred entities.
     * @param markId - string
     * @param entities - DeferredEntity[]
     */
    createMarkEntities(markId: string, entities: DeferredEntity[]): Promise<void>;
    /**
     * Deletes the entire content of a table, and returns the number of records deleted.
     * @param table - string
     * @returns number
     */
    purgeTable(table: string): Promise<void>;
    /**
     * Returns a list of all providers.
     * @returns string[]
     */
    listProviders(): Promise<string[]>;
    updateByName(provider: string, update: Partial<IngestionUpsert>): Promise<void>;
}
