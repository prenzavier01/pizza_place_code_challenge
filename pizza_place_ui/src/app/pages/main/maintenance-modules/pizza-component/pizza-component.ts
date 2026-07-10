import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AppService } from '@core/services/app-service/app-service';
import { PizzaService } from '@core/services/main-services/pizza-service/pizza-service';
import { NotificationService } from '@core/services/notification-service/notification-service';
import { TableColumnsComponent } from '@shared/components/table-component/table-columns-component/table-columns-component';
import { TableComponent } from '@shared/components/table-component/table-component';
import { NamedTemplateDirective } from '@shared/directives/named-template.directive';
import { ngZorroModules } from '@shared/imports/ngzorro.import';
import { ModalService } from '@shared/modals/modal-service';
import { NzTableConfig } from '@shared/models/table.model';
import { CurrencyPipe } from '@shared/pipes/currency.pipe';

@Component({
  selector: 'app-pizza-component',
  imports: [
    ...ngZorroModules,
    TableComponent,
    TableColumnsComponent,
    NamedTemplateDirective,
    CurrencyPipe,
    DatePipe,
  ],
  templateUrl: './pizza-component.html',
  styleUrl: './pizza-component.scss',
  providers: [
    ModalService,
    DatePipe
  ]
})
export class PizzaComponent {
  service = inject(PizzaService);
  appService = inject(AppService);
  modalService = inject(ModalService);
  notificationService = inject(NotificationService)
  router = inject(Router);

  dataSource: any = [];
  config: NzTableConfig = {
    singleActions: [],
    showSort: true
  }

  constructor() {
    this.getList();
  }

  filter = {}
  sort: any | null;
  page = {
    offset: 0,
    limit: 10
  }
  getList() {
    this.service.get(this.filter, this.sort, this.page).subscribe({
      next: response => {
        this.dataSource = response['data'];
        this.appService.setRowCount(response['count']);
      }
    })
  }

  onFilterHeaderChange(data: any) {
    this.filter = data;
    this.getList();
  }

  onSort(data: any) {
    this.sort = data;
    this.getList();
  }

  onPageChange(event: any) {
    this.page = event;
    this.getList()
  }
}
