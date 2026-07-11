import { Component, inject, signal } from '@angular/core';
import { ItemSize, MenuCategory, MenuItem } from '../../../core/models/pos-models';
import { CartService } from '../../../core/services/cart.service';
import { MenuService } from '../../../core/services/menu.service';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-menu-grid',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu-grid.component.html',
  styleUrls: ['./menu-grid.component.css'],
})
export class MenuGridComponent {
  private readonly menuService = inject(MenuService);
  private readonly cartService = inject(CartService);

  categories = this.menuService.getCategories();
  selectedCategory = signal<MenuCategory>('Meals');
  sizeOptions: ItemSize[] = ['small', 'medium', 'large'];

  get filteredItems(): MenuItem[] {
    return this.menuService.getMenuItemsByCategory(this.selectedCategory());
  }

  isModalOpen = false;
  selectedItem: MenuItem | null = null;
  selectedSize: ItemSize = 'medium';
  itemNotes = '';

  selectCategory(category: MenuCategory): void {
    this.selectedCategory.set(category);
  }

  openItemModal(item: MenuItem): void {
    this.selectedItem = item;
    this.selectedSize = 'medium';
    this.itemNotes = '';
    this.isModalOpen = true;
  }

  closeItemModal(): void {
    this.isModalOpen = false;
    this.selectedItem = null;
    this.selectedSize = 'medium';
    this.itemNotes = '';
  }

  selectSize(size: ItemSize): void {
    this.selectedSize = size;
  }

  getSelectedPrice(): number {
    if (!this.selectedItem) {
      return 0;
    }
    return this.selectedItem.sizes[this.selectedSize];
  }

  confirmAddToCart(): void {
    if (!this.selectedItem) {
      return;
    }

    this.cartService.addItem(
      this.selectedItem,
      this.selectedSize,
      this.itemNotes,
      1
    );
    this.closeItemModal();
  }

  trackByItemId(_index: number, item: MenuItem): string {
    return item.id;
  }

  trackByCategory(_index: number, category: MenuCategory): string {
    return category;
  }
}
