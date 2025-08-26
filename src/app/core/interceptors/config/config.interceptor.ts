import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, finalize } from 'rxjs';
import { SpinnerService } from '../../../shared/services/spinner/spinner.service';
import { StorageService } from '../../services/storage/storage.service';
import { HeaderKeys } from '../../utils/header-keys';

@Injectable()
export class ConfigInterceptor implements HttpInterceptor {

  constructor(private _spinner: SpinnerService, private _store: StorageService) { }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {

    let hideSpinner: boolean = this._store.get(HeaderKeys.hideSpinner);

    
    if (hideSpinner) this._store.remove(HeaderKeys.hideSpinner);
    else this._spinner.show();

    return next.handle(request).pipe(
      finalize(() => {
        if (!hideSpinner) this._spinner.hide();
      })
    );

  }

}