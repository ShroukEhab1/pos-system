import { Injectable, signal } from '@angular/core';
import { MenuCategory, MenuItem } from '../models/pos-models';

export type MenuItemPayload = Omit<MenuItem, 'id'>;

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  menuItems = signal<MenuItem[]>([
    // Meals
    {
      id: 'meal-001',
      name: 'Grilled Chicken Plate',
      price: 14.99,
      image:
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
      category: 'Meals',
      sizes: { small: 11.99, medium: 14.99, large: 18.99 },
    },
    {
      id: 'meal-002',
      name: 'Classic Beef Burger',
      price: 13.49,
      image:
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
      category: 'Meals',
      sizes: { small: 10.49, medium: 13.49, large: 16.49 },
    },
    {
      id: 'meal-003',
      name: 'Creamy Alfredo Pasta',
      price: 12.99,
      image:
        'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop',
      category: 'Meals',
      sizes: { small: 9.99, medium: 12.99, large: 15.99 },
    },
    {
      id: 'meal-004',
      name: 'Caesar Salad Bowl',
      price: 10.99,
      image:
        'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
      category: 'Meals',
      sizes: { small: 8.49, medium: 10.99, large: 13.49 },
    },
    {
      id: 'meal-005',
      name: 'Fish & Chips',
      price: 15.49,
      image:
        'https://images.unsplash.com/photo-1579202673508-ca036623ef08?w=400&h=300&fit=crop',
      category: 'Meals',
      sizes: { small: 12.49, medium: 15.49, large: 18.99 },
    },

    // Sandwiches
    {
      id: 'sand-001',
      name: 'Club Sandwich',
      price: 9.99,
      image:
        'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop',
      category: 'Sandwiches',
      sizes: { small: 7.99, medium: 9.99, large: 12.49 },
    },
    {
      id: 'sand-002',
      name: 'BLT Sandwich',
      price: 8.49,
      image:
        'https://images.unsplash.com/photo-1553909489-087f56f0d838?w=400&h=300&fit=crop',
      category: 'Sandwiches',
      sizes: { small: 6.49, medium: 8.49, large: 10.99 },
    },
    {
      id: 'sand-003',
      name: 'Chicken Wrap',
      price: 9.49,
      image:
        'https://images.unsplash.com/photo-1626700051175-6818013e578f?w=400&h=300&fit=crop',
      category: 'Sandwiches',
      sizes: { small: 7.49, medium: 9.49, large: 11.99 },
    },
    {
      id: 'sand-004',
      name: 'Grilled Panini',
      price: 10.49,
      image:
        'https://images.unsplash.com/photo-1504697751273-566559ee3975?w=400&h=300&fit=crop',
      category: 'Sandwiches',
      sizes: { small: 8.49, medium: 10.49, large: 12.99 },
    },
    {
      id: 'sand-005',
      name: 'Tuna Melt',
      price: 8.99,
      image:
        'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop&sat=-50',
      category: 'Sandwiches',
      sizes: { small: 6.99, medium: 8.99, large: 11.49 },
    },

    // Hot Drinks
    {
      id: 'hot-001',
      name: 'Espresso',
      price: 3.49,
      image:
        'https://images.unsplash.com/photo-1514434784647-5f89529807c7?w=400&h=300&fit=crop',
      category: 'Hot Drinks',
      sizes: { small: 2.49, medium: 3.49, large: 4.49 },
    },
    {
      id: 'hot-002',
      name: 'Caffe Latte',
      price: 4.49,
      image:
        'https://images.unsplash.com/photo-1461023058943-07fcbe7168af?w=400&h=300&fit=crop',
      category: 'Hot Drinks',
      sizes: { small: 3.49, medium: 4.49, large: 5.49 },
    },
    {
      id: 'hot-003',
      name: 'Hot Chocolate',
      price: 4.99,
      image:
        'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop',
      category: 'Hot Drinks',
      sizes: { small: 3.99, medium: 4.99, large: 5.99 },
    },
    {
      id: 'hot-004',
      name: 'English Breakfast Tea',
      price: 3.29,
      image:
        'https://images.unsplash.com/photo-1556678153-d72666e9470b?w=400&h=300&fit=crop',
      category: 'Hot Drinks',
      sizes: { small: 2.29, medium: 3.29, large: 4.29 },
    },
    {
      id: 'hot-005',
      name: 'Cappuccino',
      price: 4.29,
      image:
        'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop',
      category: 'Hot Drinks',
      sizes: { small: 3.29, medium: 4.29, large: 5.29 },
    },

    // Cold Drinks
    {
      id: 'cold-001',
      name: 'Iced Coffee',
      price: 4.99,
      image:
        'https://images.unsplash.com/photo-1517701604719-c53a765de415?w=400&h=300&fit=crop',
      category: 'Cold Drinks',
      sizes: { small: 3.99, medium: 4.99, large: 5.99 },
    },
    {
      id: 'cold-002',
      name: 'Fresh Lemonade',
      price: 3.99,
      image:
        'https://images.unsplash.com/photo-1523677017812-684e21364e42?w=400&h=300&fit=crop',
      category: 'Cold Drinks',
      sizes: { small: 2.99, medium: 3.99, large: 4.99 },
    },
    {
      id: 'cold-003',
      name: 'Berry Smoothie',
      price: 5.49,
      image:
        'https://images.unsplash.com/photo-1610970881699-3369be5605b8?w=400&h=300&fit=crop',
      category: 'Cold Drinks',
      sizes: { small: 4.49, medium: 5.49, large: 6.49 },
    },
    {
      id: 'cold-004',
      name: 'Sparkling Soda',
      price: 2.99,
      image:
        'https://images.unsplash.com/photo-1622483764628-447a6f7a6b31?w=400&h=300&fit=crop',
      category: 'Cold Drinks',
      sizes: { small: 1.99, medium: 2.99, large: 3.99 },
    },
    {
      id: 'cold-005',
      name: 'Mango Iced Tea',
      price: 4.29,
      image:
        'https://images.unsplash.com/photo-1556678153-d72666e9470b?w=400&h=300&fit=crop&sat=30',
      category: 'Cold Drinks',
      sizes: { small: 3.29, medium: 4.29, large: 5.29 },
    },

    // Add-ons
    {
      id: 'addon-001',
      name: 'Crispy Fries',
      price: 3.99,
      image:
        'https://images.unsplash.com/photo-1573080496216-bf895d5927a2?w=400&h=300&fit=crop',
      category: 'Add-ons',
      sizes: { small: 2.99, medium: 3.99, large: 5.49 },
    },
    {
      id: 'addon-002',
      name: 'Garlic Bread',
      price: 3.49,
      image:
        'https://images.unsplash.com/photo-1576107833257-0e6a6ce9bd77?w=400&h=300&fit=crop',
      category: 'Add-ons',
      sizes: { small: 2.49, medium: 3.49, large: 4.99 },
    },
    {
      id: 'addon-003',
      name: 'Extra Cheese',
      price: 1.99,
      image:
        'https://images.unsplash.com/photo-1486297678162-eb0353b37469?w=400&h=300&fit=crop',
      category: 'Add-ons',
      sizes: { small: 1.49, medium: 1.99, large: 2.49 },
    },
    {
      id: 'addon-004',
      name: 'Dipping Sauce',
      price: 0.99,
      image:
        'https://images.unsplash.com/photo-1583194923809-34a5e0b5e0a5?w=400&h=300&fit=crop',
      category: 'Add-ons',
      sizes: { small: 0.79, medium: 0.99, large: 1.29 },
    },
    {
      id: 'addon-005',
      name: 'Side Salad',
      price: 4.49,
      image:
        'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&sat=-30',
      category: 'Add-ons',
      sizes: { small: 3.49, medium: 4.49, large: 5.99 },
    },
  ]);

  getMenuItems(): MenuItem[] {
    return [...this.menuItems()];
  }

  getMenuItemsByCategory(category: MenuCategory): MenuItem[] {
    return this.menuItems().filter((item) => item.category === category);
  }

  getMenuItemById(id: string): MenuItem | undefined {
    return this.menuItems().find((item) => item.id === id);
  }

  getCategories(): MenuCategory[] {
    return ['Meals', 'Sandwiches', 'Hot Drinks', 'Cold Drinks', 'Add-ons'];
  }

  addMenuItem(payload: MenuItemPayload): MenuItem {
    const newItem: MenuItem = {
      ...payload,
      id: crypto.randomUUID(),
    };

    this.menuItems.update((items) => [...items, newItem]);
    return newItem;
  }

  updateMenuItem(id: string, payload: MenuItemPayload): boolean {
    const exists = this.menuItems().some((item) => item.id === id);
    if (!exists) {
      return false;
    }

    this.menuItems.update((items) =>
      items.map((item) => (item.id === id ? { ...payload, id } : item))
    );
    return true;
  }

  deleteMenuItem(id: string): boolean {
    const exists = this.menuItems().some((item) => item.id === id);
    if (!exists) {
      return false;
    }

    this.menuItems.update((items) => items.filter((item) => item.id !== id));
    return true;
  }
}
