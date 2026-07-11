import { Component, inject, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuGridComponent } from '../menu-grid/menu-grid.component';
import { OrderCartComponent } from '../order-cart/order-cart.component';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-cashier-dashboard',
  standalone: true,
  imports: [CommonModule, MenuGridComponent, OrderCartComponent],
  templateUrl: './cashier-dashboard.component.html',
  styleUrls: ['./cashier-dashboard.component.css']
})
export class CashierDashboardComponent {
  readonly cartService = inject(CartService);
  isMobileCartOpen = signal<boolean>(false);

  constructor() {
    effect(() => {
      if (this.cartService.cartItems().length === 0) {
        this.isMobileCartOpen.set(false);
      }
    });
  }

  toggleMobileCart(isOpen: boolean): void {
    this.isMobileCartOpen.set(isOpen);
  }
}
