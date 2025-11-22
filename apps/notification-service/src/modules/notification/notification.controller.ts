import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { RABBITMQ_EVENTS } from '@shared/constants/rabbitmq.constants';
import { NotificationService } from './notification.service';
import type { InventoryUpdatedEvent } from '@shared/interfaces/order-created.interface';


@Controller()
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @EventPattern(RABBITMQ_EVENTS.INVENTORY_UPDATED)
  async handleInventoryUpdated(@Payload() data: InventoryUpdatedEvent) {
    console.log('Received inventory.updated event:', data);
    await this.notificationService.sendSuccessNotification(data);
  }

  @EventPattern(RABBITMQ_EVENTS.INVENTORY_FAILED)
  async handleInventoryFailed(@Payload() data: InventoryUpdatedEvent) {
    console.log('Received inventory.failed event:', data);
    await this.notificationService.sendFailureNotification(data);
  }
}