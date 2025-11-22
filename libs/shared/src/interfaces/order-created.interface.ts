export interface OrderCreatedEvent {
  orderId: string;
  userId: string;
  itemId: string;
  quantity: number;
  timestamp: Date;
}

export interface InventoryUpdatedEvent {
  orderId: string;
  userId: string;
  itemId: string;
  quantity: number;
  success: boolean;
  message: string;
  timestamp: Date;
}