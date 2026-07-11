import { Routes } from '@angular/router';
import { CashierDashboardComponent } from './features/cashier/cashier-dashboard/cashier-dashboard.component';
import { KitchenDashboardComponent } from './features/kitchen/kitchen-dashboard/kitchen-dashboard.component';
import { MenuManagementComponent } from './features/admin/menu-management/menu-management.component';
import { LoginComponent } from './features/auth/login/login.component';
import { authGuard, loginGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent, canActivate: [loginGuard] },
  {
    path: 'cashier',
    component: CashierDashboardComponent,
    canActivate: [authGuard],
    data: { roles: ['cashier', 'admin'] }
  },
  {
    path: 'kitchen',
    component: KitchenDashboardComponent,
    canActivate: [authGuard],
    data: { roles: ['kitchen', 'admin'] }
  },
  {
    path: 'admin/menu',
    component: MenuManagementComponent,
    canActivate: [authGuard],
    data: { roles: ['admin'] }
  },
  { path: '', redirectTo: 'cashier', pathMatch: 'full' },
  { path: '**', redirectTo: 'cashier' }
];
