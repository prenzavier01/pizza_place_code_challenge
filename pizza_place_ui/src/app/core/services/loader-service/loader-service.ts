import { inject, Injectable } from '@angular/core';
import { AppService } from '../app-service/app-service';

@Injectable({
  providedIn: 'root',
})
export class LoaderService {
  appService = inject(AppService);
  private counter = 0;

  start() {
    this.counter++;
    this.appService.setLoading(true);
  }

  stop() {
    this.counter = Math.max(0, this.counter - 1);
    setTimeout(() => {
      if (this.counter === 0) {
        this.appService.setLoading(false);
      }
    }, 1000);
  }

}
