import { Injectable, signal } from '@angular/core';
import { CartItem, Order, OrderStatus } from '../models/pos-models';

export interface NewOrderPayload {
  items: CartItem[];
  total: number;
  paymentMethod: Order['paymentMethod'];
  notes: string;
}

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  orders = signal<Order[]>([]);

  addOrder(payload: NewOrderPayload): Order {
    const newOrder: Order = {
      id: crypto.randomUUID(),
      orderNumber: this.generateOrderNumber(),
      items: payload.items,
      total: payload.total,
      paymentMethod: payload.paymentMethod,
      status: 'new',
      notes: payload.notes,
      timestamp: new Date(),
    };

    this.orders.update((orders) => [...orders, newOrder]);
    return newOrder;
  }

  cancelOrder(orderId: string): boolean {
    const orderExists = this.orders().some((order) => order.id === orderId);
    if (!orderExists) {
      return false;
    }

    this.orders.update((orders) => orders.filter((order) => order.id !== orderId));
    return true;
  }

  updateOrderStatus(orderId: string, status: OrderStatus): boolean {
    const orderIndex = this.orders().findIndex((order) => order.id === orderId);
    if (orderIndex === -1) {
      return false;
    }

    this.orders.update((orders) =>
      orders.map((order) =>
        order.id === orderId ? { ...order, status } : order
      )
    );
    return true;
  }

  getOrderById(orderId: string): Order | undefined {
    return this.orders().find((order) => order.id === orderId);
  }

  getOrdersByStatus(status: OrderStatus): Order[] {
    return this.orders().filter((order) => order.status === status);
  }

  private generateOrderNumber(): string {
    const count = this.orders().length + 1;
    return `ORD-${count.toString().padStart(4, '0')}`;
  }
}
