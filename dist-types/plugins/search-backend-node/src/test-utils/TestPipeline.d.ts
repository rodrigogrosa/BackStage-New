import { IndexableDocument } from '@backstage/plugin-search-common';
import { Readable, Transform, Writable } from 'stream';
/**
 * Object resolved after a test pipeline is executed.
 * @public
 */
export type TestPipelineResult = {
    /**
     * If an error was emitted by the pipeline, it will be set here.
     */
    error: unknown;
    /**
     * A list of documents collected at the end of the pipeline. If the subject
     * under test is an indexer, this will be an empty array (because your
     * indexer should have received the documents instead).
     */
    documents: IndexableDocument[];
};
/**
 * Test utility for Backstage Search collators, decorators, and indexers.
 *
 * @example
 * An example test checking that a collator provides expected documents.
 * ```
 * it('provides expected documents', async () => {
 *   const testSubject = await yourCollatorFactory.getCollator();
 *   const pipeline = TestPipeline.fromCollator(testSubject);
 *
 *   const { documents } = await pipeline.execute();
 *
 *   expect(documents).toHaveLength(2);
 * })
 * ```
 *
 * @example
 * An example test checking that a decorator behaves as expected.
 * ```
 * it('filters private documents', async () => {
 *   const testSubject = await yourDecoratorFactory.getDecorator();
 *   const pipeline = TestPipeline
 *     .fromDecorator(testSubject)
 *     .withDocuments([{ title: 'Private', location: '/private', text: '' }]);
 *
 *   const { documents } = await pipeline.execute();
 *
 *   expect(documents).toHaveLength(0);
 * })
 * ```
 *
 * @public
 */
export declare class TestPipeline {
    private collator?;
    private decorator?;
    private indexer?;
    private constructor();
    /**
     * Provide the collator, decorator, or indexer to be tested.
     *
     * @deprecated Use `fromCollator`, `fromDecorator` or `fromIndexer` static
     *   methods to create a test pipeline instead.
     */
    static withSubject(subject: Readable | Transform | Writable): TestPipeline;
    /**
     * Create a test pipeline given a collator you want to test.
     */
    static fromCollator(collator: Readable): TestPipeline;
    /**
     * Add a collator to the test pipeline.
     */
    withCollator(collator: Readable): this;
    /**
     * Create a test pipeline given a decorator you want to test.
     */
    static fromDecorator(decorator: Transform): TestPipeline;
    /**
     * Add a decorator to the test pipeline.
     */
    withDecorator(decorator: Transform): this;
    /**
     * Create a test pipeline given an indexer you want to test.
     */
    static fromIndexer(indexer: Writable): TestPipeline;
    /**
     * Add an indexer to the test pipeline.
     */
    withIndexer(indexer: Writable): this;
    /**
     * Provide documents for testing decorators and indexers.
     */
    withDocuments(documents: IndexableDocument[]): TestPipeline;
    /**
     * Execute the test pipeline so that you can make assertions about the result
     * or behavior of the given test subject.
     */
    execute(): Promise<TestPipelineResult>;
}
