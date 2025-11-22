import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientProxy } from '@nestjs/microservices';
import { RABBITMQ_EVENTS } from '@shared/constants/rabbitmq.constants';
import { OrderCreatedEvent, InventoryUpdatedEvent } from '@shared/interfaces/order-created.interface';
import { Inventory } from './entities/inventory.entity';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class InventoryService {
  constructor(
    @InjectRepository(Inventory)
    private readonly inventoryRepository: Repository<Inventory>,
    @Inject('RABBITMQ_SERVICE')
    private readonly rabbitClient: ClientProxy,
  ) { }

  async processOrder(orderData: OrderCreatedEvent): Promise<void> {
    try {
      const inventoryItem = await this.inventoryRepository.findOne({
        where: { itemId: orderData.itemId },
      });

      if (!inventoryItem) {
        const failedEvent: InventoryUpdatedEvent = {
          orderId: orderData.orderId,
          userId: orderData.userId,
          itemId: orderData.itemId,
          quantity: orderData.quantity,
          success: false,
          message: 'Item not found in inventory',
          timestamp: new Date(),
        };
        
        await lastValueFrom(
          this.rabbitClient.emit(RABBITMQ_EVENTS.INVENTORY_FAILED, failedEvent)
        );
        console.error('Inventory failed: Item not found');
        return;
      }

      if (inventoryItem.stock < orderData.quantity) {
        const failedEvent: InventoryUpdatedEvent = {
          orderId: orderData.orderId,
          userId: orderData.userId,
          itemId: orderData.itemId,
          quantity: orderData.quantity,
          success: false,
          message: `Insufficient stock. Available: ${inventoryItem.stock}, Requested: ${orderData.quantity}`,
          timestamp: new Date(),
        };

        await lastValueFrom(
          this.rabbitClient.emit(RABBITMQ_EVENTS.INVENTORY_FAILED, failedEvent)
        );
        console.log('Inventory failed: Insufficient stock');
        return;
      }

      inventoryItem.stock -= orderData.quantity;
      await this.inventoryRepository.save(inventoryItem);

      const successEvent: InventoryUpdatedEvent = {
        orderId: orderData.orderId,
        userId: orderData.userId,
        itemId: orderData.itemId,
        quantity: orderData.quantity,
        success: true,
        message: `Stock reduced successfully. Remaining stock: ${inventoryItem.stock}`,
        timestamp: new Date(),
      };

      this.rabbitClient.emit(RABBITMQ_EVENTS.INVENTORY_UPDATED, successEvent);
      console.log('Inventory updated successfully:', successEvent);

    } catch (error) {
      const failedEvent: InventoryUpdatedEvent = {
        orderId: orderData.orderId,
        userId: orderData.userId,
        itemId: orderData.itemId,
        quantity: orderData.quantity,
        success: false,
        message: `Error processing order: ${error.message}`,
        timestamp: new Date(),
      };

      this.rabbitClient.emit(RABBITMQ_EVENTS.INVENTORY_FAILED, failedEvent);
    }
  }
}