import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AppService } from '@core/services/app-service/app-service';
import { ngZorroModules } from '@shared/imports/ngzorro.import';
import { BreadcrumbComponent } from '../breadcrumb-component/breadcrumb-component';
import { sidebarMenu } from '@core/constants/menu.constant';
import { ModalService } from '@shared/modals/modal-service';
import { RouterLinkConstants } from '@core/constants';
import { NotificationService } from '@core/services/notification-service/notification-service';

@Component({
  selector: 'app-layout-component',
  imports: [
    RouterOutlet,
    RouterLink,
    BreadcrumbComponent,
    ...ngZorroModules
  ],
  templateUrl: './layout-component.html',
  styleUrl: './layout-component.scss',
  providers: [
    ModalService
  ]
})
export class LayoutComponent {
  appService = inject(AppService);
  modalService = inject(ModalService);
  notificationService = inject(NotificationService);
  router = inject(Router);

  readonly iconLogo = '/images/pizza-place-logo.png';

  readonly sidebarMenu = sidebarMenu;
  readonly ROUTER_LINK = RouterLinkConstants;

  version = '1.0.0.000';

  isMaintenanceDrawerOpen = false;


  isSectionActive(url: string) {
    return this.router.url.includes(url);
  }

  replaceURL(url: string) {
    return url.replaceAll('/', '');
  }
}
