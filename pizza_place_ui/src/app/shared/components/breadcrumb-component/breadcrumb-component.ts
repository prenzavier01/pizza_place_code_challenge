import { Component, Input, OnInit } from '@angular/core';
import { Breadcrumb } from '@shared/models/breadcrumb.model';
import { ActivatedRoute, Router, NavigationEnd, ActivatedRouteSnapshot, RouterLink } from '@angular/router';
import { getBreadcrumbContent } from '@shared/utilities/breadcrumb.util';
import { Observable, filter } from 'rxjs';

@Component({
  selector: 'app-breadcrumb',
  imports: [
    RouterLink
  ],
  templateUrl: './breadcrumb-component.html',
  styleUrl: './breadcrumb-component.scss',
})
export class BreadcrumbComponent implements OnInit {

  @Input() label: string | undefined;
  @Input() updateBreadcrumbEvent!: Observable<void> | undefined;
  breadcrumbs!: Breadcrumb[];

  eventSubscription: any;
  isScreenSmall = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.configureBreadcrumb();
    this.initializeBreadcrumb();
  }

  configureBreadcrumb() {
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)
    ).subscribe(
      () => {
        this.initializeBreadcrumb();
      }
    );
  }

  initializeBreadcrumb() {
    this.route = this.getLastChild(this.route);
    if (this.route) {
      this.route.data.subscribe((data) => {
        this.breadcrumbs = getBreadcrumbContent(data['breadcrumb'])
      });
    }
  }

  private getLastChild(route: ActivatedRoute) {
    let child = route.root;
    while (child.firstChild) {
      child = child.firstChild;
    }
    return child;
  }
}
