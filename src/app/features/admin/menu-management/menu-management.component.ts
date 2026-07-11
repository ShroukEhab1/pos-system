import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MenuCategory, MenuItem, User, UserRole } from '../../../core/models/pos-models';
import { MenuService } from '../../../core/services/menu.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-menu-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './menu-management.component.html',
  styleUrls: ['./menu-management.component.css'],
})
export class MenuManagementComponent {
  private readonly fb = inject(FormBuilder);
  readonly menuService = inject(MenuService);
  readonly authService = inject(AuthService);

  activeTab = signal<'menu' | 'users'>('menu');

  // Menu Management State
  isModalOpen = false;
  editingItemId: string | null = null;
  categories = this.menuService.getCategories();

  // User Management State
  isUserModalOpen = false;
  editingUserId: string | null = null;
  userRoles: UserRole[] = ['admin', 'cashier', 'kitchen'];

  userForm: FormGroup = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(4)]],
    role: ['', Validators.required]
  });

  itemForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    category: ['', Validators.required],
    price: [null, [Validators.required, Validators.min(0.01)]],
    sizes: this.fb.group({
      small: [null, [Validators.required, Validators.min(0)]],
      medium: [null, [Validators.required, Validators.min(0)]],
      large: [null, [Validators.required, Validators.min(0)]],
    }),
    image: [
      '',
      [Validators.required, Validators.pattern(/^https?:\/\/.+/i)],
    ],
  });

  get modalTitle(): string {
    return this.editingItemId ? 'Edit Menu Item' : 'Add New Item';
  }

  get isEditMode(): boolean {
    return this.editingItemId !== null;
  }

  openAddModal(): void {
    this.editingItemId = null;
    this.itemForm.reset();
    this.isModalOpen = true;
  }

  openEditModal(item: MenuItem): void {
    this.editingItemId = item.id;
    this.itemForm.patchValue({
      name: item.name,
      category: item.category,
      price: item.price,
      sizes: { ...item.sizes },
      image: item.image,
    });
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.editingItemId = null;
    this.itemForm.reset();
  }

  onSubmit(): void {
    if (this.itemForm.invalid) {
      this.itemForm.markAllAsTouched();
      return;
    }

    const value = this.itemForm.value;
    const payload = {
      name: value.name.trim(),
      category: value.category as MenuCategory,
      price: Number(value.price),
      sizes: {
        small: Number(value.sizes.small),
        medium: Number(value.sizes.medium),
        large: Number(value.sizes.large),
      },
      image: value.image.trim(),
    };

    if (this.editingItemId) {
      this.menuService.updateMenuItem(this.editingItemId, payload);
    } else {
      this.menuService.addMenuItem(payload);
    }

    this.closeModal();
  }

  deleteItem(item: MenuItem): void {
    const confirmed = window.confirm(
      `Delete "${item.name}" from the menu? This action cannot be undone.`
    );
    if (confirmed) {
      this.menuService.deleteMenuItem(item.id);
    }
  }

  isInvalid(controlName: string): boolean {
    const control = this.itemForm.get(controlName);
    return !!(control && control.invalid && control.touched);
  }

  isSizeInvalid(size: 'small' | 'medium' | 'large'): boolean {
    const control = this.itemForm.get(`sizes.${size}`);
    return !!(control && control.invalid && control.touched);
  }

  getCategoryBadgeClass(category: MenuCategory): string {
    const classes: Record<MenuCategory, string> = {
      Meals: 'bg-posPrimary/10 text-posPrimary',
      Sandwiches: 'bg-purple-100 text-purple-700',
      'Hot Drinks': 'bg-posWarning/10 text-posWarning',
      'Cold Drinks': 'bg-cyan-100 text-cyan-700',
      'Add-ons': 'bg-posSuccess/10 text-posSuccess',
    };
    return classes[category];
  }

  trackByItemId(_index: number, item: MenuItem): string {
    return item.id;
  }

  // User Management Methods
  get modalUserTitle(): string {
    return this.editingUserId ? 'Edit User' : 'Add New User';
  }

  get isUserEditMode(): boolean {
    return this.editingUserId !== null;
  }

  openAddUserModal(): void {
    this.editingUserId = null;
    this.userForm.reset();
    this.userForm.get('password')?.setValidators([Validators.required, Validators.minLength(4)]);
    this.userForm.get('password')?.updateValueAndValidity();
    this.isUserModalOpen = true;
  }

  openEditUserModal(user: User): void {
    this.editingUserId = user.id;
    this.userForm.patchValue({
      username: user.username,
      password: '',
      role: user.role
    });
    this.userForm.get('password')?.setValidators([Validators.minLength(4)]);
    this.userForm.get('password')?.updateValueAndValidity();
    this.isUserModalOpen = true;
  }

  closeUserModal(): void {
    this.isUserModalOpen = false;
    this.editingUserId = null;
    this.userForm.reset();
  }

  onUserSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const value = this.userForm.value;
    
    if (this.editingUserId) {
      const existingUser = this.authService.users().find(u => u.id === this.editingUserId);
      const payload: Omit<User, 'id'> = {
        username: value.username.trim(),
        role: value.role as UserRole,
        password: value.password ? value.password : (existingUser?.password || 'password')
      };
      this.authService.updateUser(this.editingUserId, payload);
    } else {
      const payload: Omit<User, 'id'> = {
        username: value.username.trim(),
        role: value.role as UserRole,
        password: value.password
      };
      this.authService.addUser(payload);
    }

    this.closeUserModal();
  }

  deleteUser(user: User): void {
    if (user.username === this.authService.currentUser()?.username) {
      window.alert('You cannot delete your own account while logged in!');
      return;
    }

    const confirmed = window.confirm(
      `Delete user "${user.username}" (${user.role})? This action cannot be undone.`
    );
    if (confirmed) {
      this.authService.deleteUser(user.id);
    }
  }

  isUserInvalid(controlName: string): boolean {
    const control = this.userForm.get(controlName);
    return !!(control && control.invalid && control.touched);
  }

  trackByUserId(_index: number, user: User): string {
    return user.id;
  }
}
