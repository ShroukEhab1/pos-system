import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LayoutService {
  isSidebarOpen = signal<boolean>(false);

  toggleSidebar(isOpen?: boolean): void {
    if (isOpen !== undefined) {
      this.isSidebarOpen.set(isOpen);
    } else {
      this.isSidebarOpen.set(!this.isSidebarOpen());
    }
  }
}
