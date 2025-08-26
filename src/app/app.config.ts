import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptors } from '@angular/common/http';
import { APP_INITIALIZER, ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { routes } from './app.routes';
import { StorageService } from './core/services/storage/storage.service';
import { initializeApp } from './core/utils/initialize.app';
import { MToasterService } from './shared/services/toaster/toaster.service';
import { SharedModule } from './shared/shared.module';
import { ResponseInterceptor } from './core/interceptors/response/response.interceptor';
import { RequestInterceptor } from './core/interceptors/request/request.interceptor';
import { ConfigInterceptor } from './core/interceptors/config/config.interceptor';
import { SpinnerService } from './shared/services/spinner/spinner.service';
import { DialogService } from 'primeng/dynamicdialog';
import { CapitalcasePipe } from './core/pipes/capitalcase.pipe';

export const appConfig: ApplicationConfig = {
  providers: [
    CapitalcasePipe,
    MessageService,
    SpinnerService,
    MToasterService,
    DialogService,
    ConfirmationService,
    provideRouter(routes),
    importProvidersFrom(SharedModule), provideAnimations(),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ResponseInterceptor,
      multi: true
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: RequestInterceptor,
      multi: true
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ConfigInterceptor,
      multi: true
    },
    {
      provide: APP_INITIALIZER,
      useFactory: initializeApp,
      deps: [StorageService],
      multi: true
    }
  ]

};
