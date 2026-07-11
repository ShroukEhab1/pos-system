export type MenuCategory =
  | 'Meals'
  | 'Sandwiches'
  | 'Hot Drinks'
  | 'Cold Drinks'
  | 'Add-ons';

export type ItemSize = 'small' | 'medium' | 'large';

export interface MenuItemSizes {
  small: number;
  medium: number;
  large: number;
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: MenuCategory;
  sizes: MenuItemSizes;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  selectedSize: ItemSize;
  notes: string;
  itemTotal: number;
}

export type PaymentMethod = 'cash' | 'card';

export type OrderStatus = 'new' | 'preparing' | 'ready' | 'delivered';

export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  total: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  notes: string;
  timestamp: Date;
}

export type UserRole = 'admin' | 'cashier' | 'kitchen';

export interface User {
  id: string;
  username: string;
  password?: string;
  role: UserRole;
}
