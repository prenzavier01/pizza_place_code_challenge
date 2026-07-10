import { inject, Injectable } from '@angular/core';
import {
  HttpInterceptorFn,
} from '@angular/common/http';
import { HttpService } from './http-service';
import { LoaderService } from '../loader-service/loader-service';
import { finalize } from 'rxjs';

export const LoaderInterceptor: HttpInterceptorFn = (req, next) => {
  const loaderService = inject(LoaderService);
  const httpService = inject(HttpService);

  if (httpService.skip) {
    return next(req);
  }

  loaderService.start();

  return next(req).pipe(
    finalize(() => {
      loaderService.stop();
    })
  )
}