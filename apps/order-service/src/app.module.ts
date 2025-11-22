import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule } from '@nestjs/throttler';
import { OrderModule } from './modules/order/order.module';
import { Order } from './modules/order/entities/order.entity';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
        }),
        TypeOrmModule.forRoot({
            type: 'postgres',
            host: process.env.DB_HOST ?? 'localhost',
            port: Number.parseInt(process.env.DB_PORT ?? '5432'),
            username: process.env.DB_USERNAME ?? '',
            password: process.env.DB_PASSWORD ?? '',
            database: process.env.DB_NAME_ORDER ?? '',
            entities: [Order],
            synchronize: true,
        }),
        ThrottlerModule.forRoot([{
            ttl: Number.parseInt(process.env.RATE_LIMIT_TTL ?? '60'),
            limit: Number.parseInt(process.env.RATE_LIMIT_MAX ?? '10'),
        }]),
        OrderModule,
    ],
    providers: [],
})
export class AppModule { }