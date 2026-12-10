import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivateFn, Router } from '@angular/router';

export const adminGuard: CanActivateFn = () => {

  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  // Durante a renderização no servidor, não acessamos o sessionStorage.
  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  const token = sessionStorage.getItem('token');
  const perfil = sessionStorage.getItem('perfilUsuario');

  // Se não estiver logado, vai para o login.
  if (!token) {
    return router.createUrlTree(['/login']);
  }

  // Se não for administrador, vai para a página inicial.
  if (perfil !== 'ADMIN') {
    return router.createUrlTree(['/']);
  }

  // Somente administrador pode entrar.
  return true;
};
