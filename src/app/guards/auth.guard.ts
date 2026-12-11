import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  const token = sessionStorage.getItem('token');

  if (!token) {
    return router.createUrlTree(['/login'], {
      queryParams: {
        mensagem: 'Você precisa fazer login para acessar esta página.'
      }
    });
  }

  return true;
};
