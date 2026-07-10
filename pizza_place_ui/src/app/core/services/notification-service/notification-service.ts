import { inject, Injectable } from '@angular/core';
import { NzNotificationPlacement, NzNotificationService } from 'ng-zorro-antd/notification';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  notification = inject(NzNotificationService);

  show(status: string, title: string, description?: string, duration?: number, position?: NzNotificationPlacement) {
    let placement: NzNotificationPlacement = 'top';
    if (position){
      placement = position;
    }
    switch (status) {
      case 'success':
        return this.notification.success(title, description || '', {
          nzDuration: duration || 3000,
          nzPlacement: placement 
        });
      case 'error':
        return this.notification.error(title, description || '', {
          nzDuration: duration || 3000,
          nzPlacement: placement
        });
      case 'info':
        return this.notification.info(title, description || '', {
          nzDuration: duration || 3000,
          nzPlacement: placement
        });
      case 'warning':
        return this.notification.warning(title, description || '', {
          nzDuration: duration || 3000,
          nzPlacement: placement
        });
      default:
        return this.notification.success(title, description || '', {
          nzDuration: duration || 3000,
          nzPlacement: placement
        });
    }
  }
}
