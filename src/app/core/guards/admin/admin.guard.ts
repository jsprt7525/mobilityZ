import { CanActivateFn, Router } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = (route, state) => {
  const _router = inject(Router);
  console.log(environment.isAdminEnv,"environment.isAdminEnv")
  if(!environment.isAdminEnv) return true
  else {
    _router.navigateByUrl('/auth/login')
    return false
  }  
};
