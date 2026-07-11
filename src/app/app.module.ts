import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';
import { HeaderComponent } from './shared/components/header/header.component';
import { MenuManagementComponent } from './features/admin/menu-management/menu-management.component';
import { CashierDashboardComponent } from './features/cashier/cashier-dashboard/cashier-dashboard.component';
import { MenuGridComponent } from './features/cashier/menu-grid/menu-grid.component';
import { OrderCartComponent } from './features/cashier/order-cart/order-cart.component';
import { KitchenDashboardComponent } from './features/kitchen/kitchen-dashboard/kitchen-dashboard.component';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    FormsModule,
    AppRoutingModule,
    CashierDashboardComponent,
    MenuGridComponent,
    OrderCartComponent,
    KitchenDashboardComponent,
    SidebarComponent,
    HeaderComponent,
    MenuManagementComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
