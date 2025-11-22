import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';
import { RABBITMQ_EVENTS } from '@shared/constants/rabbitmq.constants';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [
          `amqp://${process.env.RABBITMQ_USER}:${process.env.RABBITMQ_PASSWORD}@${process.env.RABBITMQ_HOST}:${process.env.RABBITMQ_PORT}`
        ],
        queue: process.env.RABBITMQ_QUEUE_INVENTORY,
        queueOptions: { durable: true },
        exchange: 'amq.topic',
        exchangeOptions: { durable: true },
        routingKey: RABBITMQ_EVENTS.ORDER_CREATED,
      },
    },
  );

  await app.listen();
  console.log('Inventory Service is listening...');
}

/* eslint-disable unicorn/prefer-top-level-await */
bootstrap();
