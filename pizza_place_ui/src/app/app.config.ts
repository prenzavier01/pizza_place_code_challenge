import { ANIMATION_MODULE_TYPE, ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';

import { routes } from './app.routes';
import { provideNzI18n, en_US } from 'ng-zorro-antd/i18n';
import { provideNzIcons } from 'ng-zorro-antd/icon';
import * as AllIcons from '@ant-design/icons-angular/icons';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { HTTP_INTERCEPTORS, provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { LoaderInterceptor } from '@core/services/http-service/http.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withHashLocation()),
    provideNzIcons(Object.values(AllIcons)),
    provideNzI18n(en_US),
    // provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch(), withInterceptors([LoaderInterceptor])),
    { provide: ANIMATION_MODULE_TYPE, useValue: 'NoopAnimations' },
  ],
};
