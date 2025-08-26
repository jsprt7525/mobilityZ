import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { StorageService } from '../../services/storage/storage.service';
import { HeaderKeys } from '../../utils/header-keys';

@Injectable()
export class RequestInterceptor implements HttpInterceptor {

  constructor(private _store: StorageService) { }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const token = this._store.getAuthToken();
    const timeZoneOffset = Intl.DateTimeFormat().resolvedOptions().timeZone;     // Fetching the timezone area of browser.
    if (token) {
      request = request.clone({
        setHeaders: {
          Authorization: HeaderKeys.bearer + ' ' + token,
          timeZone: timeZoneOffset
        }
      });
    }
    return next.handle(request);
  }
}