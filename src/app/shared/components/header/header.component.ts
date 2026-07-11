import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LayoutService } from '../../../core/services/layout.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  readonly layoutService = inject(LayoutService);
  readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  getPageTitle(): string {
    const url = this.router.url;
    if (url.includes('/cashier')) {
      return 'Cashier POS Dashboard';
    } else if (url.includes('/kitchen')) {
      return 'Kitchen Display System (KDS)';
    } else if (url.includes('/admin/menu')) {
      return 'Menu Management Panel';
    }
    return 'POS Dashboard';
  }
}
