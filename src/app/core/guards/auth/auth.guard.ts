import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { StorageService } from '../../services/storage/storage.service';

export const AuthGuard: CanActivateFn = (route, state) => {
  const store: StorageService = inject(StorageService); //Injecting the service
  const router = inject(Router);

  //Getting the token information from local storage.
  const loggedInUser = store.getAuthToken();
  if (!loggedInUser) {
    router.navigateByUrl('/auth/login'); //If no token is found, then user will be redirected to the login screen.
    return false;
  }
  return true;
};
