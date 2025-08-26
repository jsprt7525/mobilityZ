import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { StorageService } from '../services/storage/storage.service';

@Injectable({
  providedIn: 'root'
})
export class HelperService {

  appLoaded!: boolean;
  role!: string;
  menuClicked: Subject<any> = new Subject<any>();
  menuClicked$ = this.menuClicked.asObservable();

  //Real time header profile pic update
  updateProfilePic:Subject<any> = new Subject<any>;
  updateProfilePic$ = this.updateProfilePic.asObservable();

  redirectNotification: Subject<any> = new Subject<any>();
  redirectNotification$ = this.redirectNotification.asObservable();

  constructor(
    private _store: StorageService,
    private _router: Router
  ) { }

  // Update the color codes when application initializes and before navigation to main module.
  // updateColorTheme(data: any) {
  //   document.documentElement.style.setProperty(CONSTANTS.primaryColorVariable, data.primary_color);
  //   document.documentElement.style.setProperty(CONSTANTS.secondaryColorVariable, data.secondary_color);
  // }

  logout() {
    this._store.clear()
    this._router.navigate(['/auth/login']);
}
}
