import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // 1. Verificar si está logueado
  if (!authService.isAuthenticated) {
    router.navigate(['/login']);
    return false;
  }

  // 2. Verificar Roles (si la ruta requiere uno específico)
  const requiredRole = route.data?.['role'];
  if (requiredRole && authService.currentRole !== requiredRole) {
    alert('No tienes permiso para ver esta página');
    // Redirigir a su dashboard correspondiente
    const role = authService.currentRole;
    if (role === 'Admin') router.navigate(['/admin']);
    else if (role === 'Asesor') router.navigate(['/asesor']);
    else router.navigate(['/estudiante']);
    return false;
  }

  return true;
};