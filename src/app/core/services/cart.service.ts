import { computed, Injectable, signal } from '@angular/core';
import {
  CartItem,
  ItemSize,
  MenuItem,
  PaymentMethod,
} from '../models/pos-models';

export interface CartLineItem extends CartItem {
  lineId: string;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cartItems = signal<CartLineItem[]>([]);
  paymentMethod = signal<PaymentMethod>('cash');

  total = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.itemTotal, 0)
  );

  itemCount = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.quantity, 0)
  );

  addItem(
    menuItem: MenuItem,
    selectedSize: ItemSize,
    notes: string,
    quantity = 1
  ): void {
    const unitPrice = menuItem.sizes[selectedSize];
    const normalizedNotes = notes.trim();

    const existing = this.cartItems().find(
      (item) =>
        item.menuItem.id === menuItem.id &&
        item.selectedSize === selectedSize &&
        item.notes === normalizedNotes
    );

    if (existing) {
      this.updateQuantity(existing.lineId, existing.quantity + quantity);
      return;
    }

    const newItem: CartLineItem = {
      lineId: crypto.randomUUID(),
      menuItem,
      quantity,
      selectedSize,
      notes: normalizedNotes,
      itemTotal: unitPrice * quantity,
    };

    this.cartItems.update((items) => [...items, newItem]);
  }

  updateQuantity(lineId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(lineId);
      return;
    }

    this.cartItems.update((items) =>
      items.map((item) => {
        if (item.lineId !== lineId) {
          return item;
        }

        const unitPrice = item.menuItem.sizes[item.selectedSize];
        return {
          ...item,
          quantity,
          itemTotal: unitPrice * quantity,
        };
      })
    );
  }

  incrementQuantity(lineId: string): void {
    const item = this.cartItems().find((line) => line.lineId === lineId);
    if (item) {
      this.updateQuantity(lineId, item.quantity + 1);
    }
  }

  decrementQuantity(lineId: string): void {
    const item = this.cartItems().find((line) => line.lineId === lineId);
    if (item) {
      this.updateQuantity(lineId, item.quantity - 1);
    }
  }

  removeItem(lineId: string): void {
    this.cartItems.update((items) =>
      items.filter((item) => item.lineId !== lineId)
    );
  }

  clearCart(): void {
    this.cartItems.set([]);
    this.paymentMethod.set('cash');
  }

  setPaymentMethod(method: PaymentMethod): void {
    this.paymentMethod.set(method);
  }

  toCartItems(): CartItem[] {
    return this.cartItems().map(({ lineId: _lineId, ...item }) => item);
  }
}
