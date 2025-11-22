import { Injectable } from '@nestjs/common';
import { InventoryUpdatedEvent } from '@shared/interfaces/order-created.interface';

@Injectable()
export class NotificationService {
  async sendSuccessNotification(data: InventoryUpdatedEvent): Promise<void> {
    console.log(`ORDER SUCCESSFULLY PROCESSED`);
    console.log(`User: ${data.userId}`);
    console.log(`Order ID: ${data.orderId}`);
    console.log(`Item ID: ${data.itemId}`);
    console.log(`Quantity: ${data.quantity}`);
    console.log(`Message: ${data.message}`);
    console.log(`Timestamp: ${data.timestamp}`);
    console.log('─'.repeat(50));
  }

  async sendFailureNotification(data: InventoryUpdatedEvent): Promise<void> {
    console.log(`ORDER PROCESSING FAILED`);
    console.log(`User: ${data.userId}`);
    console.log(`Order ID: ${data.orderId}`);
    console.log(`Item ID: ${data.itemId}`);
    console.log(`Quantity: ${data.quantity}`);
    console.log(`Reason: ${data.message}`);
    console.log(`Timestamp: ${data.timestamp}`);
    console.log('─'.repeat(50));
  }
}
