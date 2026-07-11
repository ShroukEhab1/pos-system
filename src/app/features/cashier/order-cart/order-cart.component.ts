import { Component, inject } from '@angular/core';
import { PaymentMethod } from '../../../core/models/pos-models';
import { CartLineItem, CartService } from '../../../core/services/cart.service';
import { OrderService } from '../../../core/services/order.service';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-cart.component.html',
  styleUrls: ['./order-cart.component.css'],
})
export class OrderCartComponent {
  readonly cartService = inject(CartService);
  private readonly orderService = inject(OrderService);

  receiptDate = new Date();
  lastOrderNumber = '';

  selectPayment(method: PaymentMethod): void {
    this.cartService.setPaymentMethod(method);
  }

  confirmAndSendToKitchen(): void {
    if (this.cartService.cartItems().length === 0) {
      return;
    }

    const order = this.orderService.addOrder({
      items: this.cartService.toCartItems(),
      total: this.cartService.total(),
      paymentMethod: this.cartService.paymentMethod(),
      notes: '',
    });

    this.lastOrderNumber = order.orderNumber;
    this.cartService.clearCart();
  }

  printInvoice(): void {
    if (this.cartService.cartItems().length === 0) {
      return;
    }

    this.receiptDate = new Date();
    setTimeout(() => window.print(), 100);
  }

  trackByLineId(_index: number, item: CartLineItem): string {
    return item.lineId;
  }

  capitalizeSize(size: string): string {
    return size.charAt(0).toUpperCase() + size.slice(1);
  }
}
