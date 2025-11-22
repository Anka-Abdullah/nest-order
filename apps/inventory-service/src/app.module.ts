import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { InventoryModule } from './modules/inventory/inventory.module';
import { Inventory } from './modules/inventory/entities/inventory.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST ?? 'localhost',
      port: Number.parseInt(process.env.DB_PORT ?? '5432'),
      username: process.env.DB_USERNAME ?? '',
      password: process.env.DB_PASSWORD ?? '',
      database: process.env.DB_NAME_INVENTORY ?? '',
      entities: [Inventory],
      synchronize: false,
    }),
    ClientsModule.registerAsync([
      {
        name: 'RABBITMQ_SERVICE',
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (config: ConfigService) => ({
          transport: Transport.RMQ,
          options: {
            urls: [
              `amqp://${config.get('RABBITMQ_USER')}:${config.get('RABBITMQ_PASSWORD')}@${config.get(
                'RABBITMQ_HOST',
              )}:${config.get('RABBITMQ_PORT')}`,
            ],
            queue: config.get('RABBITMQ_QUEUE_ORDER'),
            queueOptions: { durable: true },
          },
        }),
      },
    ]),
    InventoryModule,
  ],
})
export class AppModule { }