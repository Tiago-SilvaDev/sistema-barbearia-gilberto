import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {

  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  // Evita acessar sessionStorage durante o SSR.
  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  const token = sessionStorage.getItem('token');

  // Se não estiver autenticado, redireciona para o login.
  if (!token) {
    return router.createUrlTree(['/login']);
  }

  return true;
};
