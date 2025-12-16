/**
 * The module "sqs" for the Backstage backend plugin "events"
 * adding an AWS SQS-based publisher,
 * receiving events from an AWS SQS queue and passing it to the
 * internal event broker.
 *
 * @packageDocumentation
 */
export { eventsModuleAwsSqsConsumingEventPublisher as default } from './service/eventsModuleAwsSqsConsumingEventPublisher';
export { AwsSqsConsumingEventPublisher } from './publisher/AwsSqsConsumingEventPublisher';
