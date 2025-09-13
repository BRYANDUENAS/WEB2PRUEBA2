import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { LoginA } from '../services/login-a';

export const productogGuard: CanActivateFn = (route, state) => {
  
  let servicio = inject(LoginA)

  if (servicio.logueado()) {
    return true;
  } else {
    return false;
  }
};
