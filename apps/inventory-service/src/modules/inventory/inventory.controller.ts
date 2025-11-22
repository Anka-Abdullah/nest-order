import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { InventoryService } from './inventory.service';
import { RABBITMQ_EVENTS } from '@shared/constants/rabbitmq.constants';
import type { OrderCreatedEvent } from '@shared/interfaces/order-created.interface';

@Controller()
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @EventPattern(RABBITMQ_EVENTS.ORDER_CREATED)
  async handleOrderCreated(@Payload() data: OrderCreatedEvent) {
    await this.inventoryService.processOrder(data);
  }
}
