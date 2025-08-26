import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { MToasterService } from '../../../shared/services/toaster/toaster.service';
import { APP_MESSAGES } from '../../utils/app-messages';
import { CommonService } from '../../services/storage/common.service';
import { HelperService } from '../../helpers/helper.service';

@Injectable()
export class ResponseInterceptor implements HttpInterceptor {

  errorCodes: any[] = [400, 404, 408, 409, 413, 422, 500, 503, 403];

  constructor(private _toaster: MToasterService, private _helper: HelperService) { }

  // Error interceptor is used for handling errors at a common place for all HTTP requests!
  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          if (this.errorCodes.includes(+error.status)) {
            if(error.error.message != APP_MESSAGES.errorMessage.notVerified) {
              this._toaster.showError(error.error.message);
            }
          } else if (+error.status === 401) {
            this._toaster.showError(error.error.message);
            this._helper.logout();
          }
          else{
            this._toaster.showError(APP_MESSAGES.errorMessage.somethingWrong);
          }
          return throwError(() => error);
        }))
  }

}