import { Injectable, Inject, Logger, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientProxy } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';

import { CreateOrderDto } from './dto/create-order.dto';
import { BaseResponseDto } from '@shared/dto/base-response.dto';
import { RABBITMQ_EVENTS } from '@shared/constants/rabbitmq.constants';
import { OrderCreatedEvent } from '@shared/interfaces/order-created.interface';
import { Order } from './entities/order.entity';

@Injectable()
export class OrderService {
    private readonly logger = new Logger(OrderService.name);

    constructor(
        @InjectRepository(Order)
        private readonly orderRepository: Repository<Order>,

        @Inject('RABBITMQ_SERVICE')
        private readonly rabbitClient: ClientProxy,
    ) { }

    async createOrder(createOrderDto: CreateOrderDto): Promise<BaseResponseDto<Order>> {
        try {
            const order = this.orderRepository.create(createOrderDto);
            const savedOrder = await this.orderRepository.save(order);

            const event: OrderCreatedEvent = {
                orderId: savedOrder.id,
                userId: savedOrder.userId,
                itemId: savedOrder.itemId,
                quantity: savedOrder.quantity,
                timestamp: new Date(),
            };

            await lastValueFrom(
                this.rabbitClient.emit(RABBITMQ_EVENTS.ORDER_CREATED, event),
            );

            this.logger.log(`Order event published to RabbitMQ for order ID: ${savedOrder.id}`);

            return new BaseResponseDto(
                true,
                'Order created successfully with pending status',
                savedOrder,
            );
        } catch (error) {
            if (error instanceof BadRequestException) throw error;
            throw new InternalServerErrorException('Failed to create order. Please try again later.');
        }
    }
}
