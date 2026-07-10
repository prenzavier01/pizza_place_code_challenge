import { inject, Injectable } from '@angular/core';
import { NzModalService } from 'ng-zorro-antd/modal';
import { ConfirmModalComponent } from './confirm-modal-component/confirm-modal-component';

@Injectable({
  providedIn: 'root',
})
export class ModalService {
  service = inject(NzModalService);
  
  confirm(title: string, message: string) {
    return this.service.create({
      nzContent: ConfirmModalComponent,
      nzData: message,
      nzTitle: title,
      nzClassName: '!w-1/4',
      nzZIndex: 100
    });
  }
}
