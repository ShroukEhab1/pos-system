import { Injectable, signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { User, UserRole } from '../models/pos-models';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly router = inject(Router);

  // Mock database containing default users
  users = signal<User[]>([
    { id: '1', username: 'admin', password: 'password', role: 'admin' },
    { id: '2', username: 'cashier', password: 'password', role: 'cashier' },
    { id: '3', username: 'kitchen', password: 'password', role: 'kitchen' },
  ]);

  currentUser = signal<User | null>(null);

  constructor() {
    // Sync session state from localStorage
    const savedUser = localStorage.getItem('pos_user');
    if (savedUser) {
      try {
        this.currentUser.set(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('pos_user');
      }
    }
  }

  login(username: string, password: string): boolean {
    const foundUser = this.users().find(
      (u) =>
        u.username.toLowerCase() === username.trim().toLowerCase() &&
        u.password === password
    );

    if (foundUser) {
      const sessionUser = { ...foundUser };
      delete sessionUser.password; // Omit password in active state
      this.currentUser.set(sessionUser);
      localStorage.setItem('pos_user', JSON.stringify(sessionUser));
      
      this.redirectByRole(sessionUser.role);
      return true;
    }
    return false;
  }

  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem('pos_user');
    this.router.navigate(['/login']);
  }

  redirectByRole(role: UserRole): void {
    switch (role) {
      case 'admin':
        this.router.navigate(['/admin/menu']);
        break;
      case 'cashier':
        this.router.navigate(['/cashier']);
        break;
      case 'kitchen':
        this.router.navigate(['/kitchen']);
        break;
    }
  }

  addUser(payload: Omit<User, 'id'>): User {
    const newUser: User = {
      ...payload,
      id: crypto.randomUUID(),
    };
    this.users.update((list) => [...list, newUser]);
    return newUser;
  }

  updateUser(id: string, payload: Omit<User, 'id'>): boolean {
    const exists = this.users().some((u) => u.id === id);
    if (!exists) {
      return false;
    }
    this.users.update((list) =>
      list.map((u) => (u.id === id ? { ...payload, id } : u))
    );
    return true;
  }

  deleteUser(id: string): boolean {
    const exists = this.users().some((u) => u.id === id);
    if (!exists) {
      return false;
    }
    this.users.update((list) => list.filter((u) => u.id !== id));
    return true;
  }
}
