import { test, expect } from '@playwright/test';
import { Kafka, logLevel } from 'kafkajs';
import Ajv from 'ajv';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const KAFKA_BROKER = process.env.KAFKA_BROKER || 'localhost:9092';
const KAFKA_TOPIC = process.env.KAFKA_TOPIC || 'gps-raw-events';

interface TelemetryEvent {
  eventId: string;
  vehicleId: string;
  lat: number;
  lng: number;
  speed: number;
}

const telemetrySchema = {
  type: 'object',
  required: ['eventId', 'vehicleId', 'lat', 'lng', 'speed'],
  properties: {
    eventId: { type: 'string', minLength: 1 },
    vehicleId: { type: 'string', minLength: 1 },
    lat: { type: 'number', minimum: -90, maximum: 90 },
    lng: { type: 'number', minimum: -180, maximum: 180 },
    speed: { type: 'number', minimum: 0 },
  },
  additionalProperties: false,
};

const ajv = new Ajv({ allErrors: true });
const validateTelemetry = ajv.compile(telemetrySchema);

test('Kafka | Publica y consume un evento de telemetría GPS válido en gps-raw-events', async () => {
  const kafka = new Kafka({
    clientId: 'avl-qa-telemetry-client',
    brokers: [KAFKA_BROKER],
    logLevel: logLevel.ERROR,
  });

  const admin = kafka.admin();
  const producer = kafka.producer();
  const consumer = kafka.consumer({ groupId: `avl-qa-group-${Date.now()}` });

  const expectedEvent: TelemetryEvent = {
    eventId: `evt-${Date.now()}`,
    vehicleId: 'VEH-99',
    lat: 4.6,
    lng: -74.08,
    speed: 65,
  };

  try {
    await admin.connect();
    await admin.createTopics({
      waitForLeaders: true,
      topics: [{ topic: KAFKA_TOPIC, numPartitions: 1, replicationFactor: 1 }],
    });

    await consumer.connect();
    await consumer.subscribe({ topic: KAFKA_TOPIC, fromBeginning: false });

    const consumerReady = new Promise<void>((resolve) => {
      consumer.on(consumer.events.GROUP_JOIN, () => resolve());
    });

    const receivedEventPromise = new Promise<TelemetryEvent>((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error('Timeout esperando el evento de telemetría en Kafka'));
      }, 20_000);

      consumer
        .run({
          eachMessage: async ({ message }) => {
            if (!message.value) return;
            const parsed = JSON.parse(message.value.toString()) as TelemetryEvent;
            if (parsed.eventId === expectedEvent.eventId) {
              clearTimeout(timer);
              resolve(parsed);
            }
          },
        })
        .catch(reject);
    });

    await consumerReady;

    await producer.connect();
    await producer.send({
      topic: KAFKA_TOPIC,
      messages: [{ key: expectedEvent.vehicleId, value: JSON.stringify(expectedEvent) }],
    });

    const receivedEvent = await receivedEventPromise;

    const isValid = validateTelemetry(receivedEvent);
    expect(isValid, JSON.stringify(validateTelemetry.errors, null, 2)).toBe(true);
    expect(receivedEvent).toEqual(expectedEvent);
  } finally {
    await producer.disconnect().catch(() => {});
    await consumer.disconnect().catch(() => {});
    await admin.disconnect().catch(() => {});
  }
});
