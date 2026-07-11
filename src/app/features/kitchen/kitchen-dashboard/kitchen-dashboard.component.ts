import { Component, inject, signal, effect, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../../core/services/order.service';
import { Order, OrderStatus } from '../../../core/models/pos-models';

@Component({
  selector: 'app-kitchen-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './kitchen-dashboard.component.html',
  styleUrls: ['./kitchen-dashboard.component.css']
})
export class KitchenDashboardComponent implements OnInit {
  readonly orderService = inject(OrderService);

  currentTime = signal<Date>(new Date());
  selectedTab = signal<'active' | 'completed'>('active');

  private knownOrderIds = new Set<string>();

  constructor() {
    // Populate existing orders so they don't trigger chimes on load
    const initialOrders = this.orderService.orders();
    for (const order of initialOrders) {
      this.knownOrderIds.add(order.id);
    }

    // Effect to play audio chime when a brand new order is added
    effect(() => {
      const currentOrders = this.orderService.orders();
      let hasNewOrder = false;

      for (const order of currentOrders) {
        if (!this.knownOrderIds.has(order.id)) {
          this.knownOrderIds.add(order.id);
          if (order.status === 'new') {
            hasNewOrder = true;
          }
        }
      }

      if (hasNewOrder) {
        this.playAlertSound();
      }
    });
  }

  ngOnInit(): void {
    // Update current time every second to refresh elapsed time labels
    setInterval(() => {
      this.currentTime.set(new Date());
    }, 1000);
  }

  get filteredOrders(): Order[] {
    const orders = this.orderService.orders();
    if (this.selectedTab() === 'active') {
      return orders.filter((o) => o.status !== 'delivered');
    } else {
      return orders.filter((o) => o.status === 'delivered');
    }
  }

  getElapsedTime(timestamp: Date): string {
    const diffMs = this.currentTime().getTime() - new Date(timestamp).getTime();
    const diffSecs = Math.floor(Math.max(0, diffMs) / 1000);
    const diffMins = Math.floor(diffSecs / 60);

    if (diffMins > 0) {
      return `${diffMins}m ${diffSecs % 60}s ago`;
    }
    return `${diffSecs}s ago`;
  }

  getStatusLabel(status: OrderStatus): string {
    switch (status) {
      case 'new':
        return 'New Order';
      case 'preparing':
        return 'Preparing';
      case 'ready':
        return 'Ready for Delivery';
      case 'delivered':
        return 'Delivered';
      default:
        return '';
    }
  }

  getActionButtonLabel(status: OrderStatus): string {
    switch (status) {
      case 'new':
        return 'Start Preparing';
      case 'preparing':
        return 'Mark as Ready';
      case 'ready':
        return 'Mark as Delivered';
      default:
        return '';
    }
  }

  advanceOrderStatus(order: Order): void {
    let nextStatus: OrderStatus | null = null;
    if (order.status === 'new') {
      nextStatus = 'preparing';
    } else if (order.status === 'preparing') {
      nextStatus = 'ready';
    } else if (order.status === 'ready') {
      nextStatus = 'delivered';
    }

    if (nextStatus) {
      this.orderService.updateOrderStatus(order.id, nextStatus);
    }
  }

  playAlertSound(): void {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const now = audioCtx.currentTime;

      // Ding Osc (D5 note)
      const osc1 = audioCtx.createOscillator();
      const gain1 = audioCtx.createGain();
      osc1.connect(gain1);
      gain1.connect(audioCtx.destination);
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(587.33, now);
      gain1.gain.setValueAtTime(0, now);
      gain1.gain.linearRampToValueAtTime(0.15, now + 0.05);
      gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
      osc1.start(now);
      osc1.stop(now + 0.4);

      // Dong Osc (A5 note, slightly offset)
      const osc2 = audioCtx.createOscillator();
      const gain2 = audioCtx.createGain();
      osc2.connect(gain2);
      gain2.connect(audioCtx.destination);
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(880.0, now + 0.15);
      gain2.gain.setValueAtTime(0, now + 0.15);
      gain2.gain.linearRampToValueAtTime(0.15, now + 0.2);
      gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      osc2.start(now + 0.15);
      osc2.stop(now + 0.6);
    } catch (e) {
      console.warn('HTML5 Audio Context not supported or blocked by security policies:', e);
    }
  }

  capitalize(val: string): string {
    if (!val) return '';
    return val.charAt(0).toUpperCase() + val.slice(1);
  }
}
