import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { StorageService } from '../../services/storage/storage.service';
import { APP_ROLES } from '../../utils/app-roles';

export const ConsentGivenGuard: CanActivateFn = (route, state) => {
  const _router = inject(Router);
  const _storage = inject(StorageService);

  let disclaimer = _storage.getUserData().disclaimer_signed;
  let new_login = _storage.getUserData().new_login;
  let consent = _storage.getUserData().consent;
  let role = APP_ROLES[_storage.getRole()];
  if (role == 'doctor' || role == 'admin' || (disclaimer && consent && !new_login))
    return true;
  else {
    _router.navigateByUrl('/main/profile');
    return false;
  }
};
