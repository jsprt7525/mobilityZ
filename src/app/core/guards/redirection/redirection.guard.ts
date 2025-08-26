import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { StorageService } from '../../services/storage/storage.service';

export const redirectionGuard: CanActivateFn = (route, state) => {
  const _router = inject(Router);
  const _storage = inject(StorageService);

  let token = _storage.getAuthToken();
  if (!token)
    return true;       // If there is no token then redirect to main login screen.
  else {
    _router.navigateByUrl('/main/dashboard')      // If user refreshes screen then redirect to dashboard screen.
    return false;
  }
};
