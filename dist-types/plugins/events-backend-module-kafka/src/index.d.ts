/**
 * The module "kafka" for the Backstage backend plugin "events"
 * adding an Kafka-based publisher,
 * receiving events from an Kafka topic and passing it to the
 * internal event broker.
 *
 * @packageDocumentation
 */
export { eventsModuleKafkaConsumingEventPublisher as default } from './service/eventsModuleKafkaConsumingEventPublisher';
