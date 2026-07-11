import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const currentUser = authService.currentUser();
  if (!currentUser) {
    router.navigate(['/login']);
    return false;
  }

  // Check roles from route data
  const allowedRoles = route.data['roles'] as string[];
  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    // Redirect to default page for user role
    authService.redirectByRole(currentUser.role);
    return false;
  }

  return true;
};

export const loginGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const currentUser = authService.currentUser();

  if (currentUser) {
    authService.redirectByRole(currentUser.role);
    return false;
  }
  return true;
};
