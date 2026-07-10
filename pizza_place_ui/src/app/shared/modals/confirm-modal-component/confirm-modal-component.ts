import { AfterViewInit, ChangeDetectorRef, Component, inject } from '@angular/core';
import { ngZorroModules } from '@shared/imports/ngzorro.import';
import { NzModalFooterDirective, NzModalRef } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-confirm-modal-component',
  imports: [
    ...ngZorroModules,
    NzModalFooterDirective
  ],
  templateUrl: './confirm-modal-component.html',
  styleUrl: './confirm-modal-component.scss',
})
export class ConfirmModalComponent implements AfterViewInit {
  modalRef = inject(NzModalRef<ConfirmModalComponent>);
  private cdr = inject(ChangeDetectorRef);

  message = '';

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.message = this.modalRef.getConfig().nzData;
      this.cdr.detectChanges();
    });
  }

  submit() {
    this.modalRef.close({
      data: true
    });
  }

  close() {
    this.modalRef.close({
      data: false
    });
  }
}
