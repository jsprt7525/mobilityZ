import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { SpinnerService } from '../../../shared/services/spinner/spinner.service';
import { AppInitialize } from '../../helpers/config';
import { HelperService } from '../../helpers/helper.service';
import { StorageService } from '../../services/storage/storage.service';
import { StorageKeys } from '../../utils/storage-keys';
import { initializeApp } from '../../utils/initialize.app';

@Injectable({
  providedIn: 'root'
})
export class ResolveGuard implements Resolve<any> {
  constructor(
    private _helper: HelperService,
    private _loader: SpinnerService,
    private _http: HttpClient,
    private _store: StorageService
  ) { }

  // The Resolve Guard pre-fetches the data before navigating to the route!
  resolve(): Promise<any> {
    const appInfo = this._store.get(StorageKeys.appInfo);
    if (appInfo) {
      return new Promise((resolve) => {
        resolve(appInfo);
      })
    }

    return new Promise((resolve) => {
      this._loader.show();

      this._http.get(AppInitialize.initializeData).subscribe({
        next: (res: any) => {
          if (res.data) {
            resolve(res);
            this._store.save(StorageKeys.languages, res.data.languages)
            this._store.save(StorageKeys.appInfo, res.data);
            initializeApp(this._store);
          }
          this._loader.hide();
        },
        error: () => {
          this._loader.hide();
        }
      })
    });
  }
}
