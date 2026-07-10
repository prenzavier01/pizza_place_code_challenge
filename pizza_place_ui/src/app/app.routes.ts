import { Routes } from '@angular/router';
import { BreadcrumbConstant } from '@core/constants';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'app',
  },
  {
    path: 'app',
    loadComponent: () => import('./shared/components/layout-component/layout-component').then(m => m.LayoutComponent),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard',
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/main/dashboard-component/dashboard-component').then(m => m.DashboardComponent),
        data: { breadcrumb: BreadcrumbConstant.DASHBOARD }
      },
      {
        path: 'orders',
        loadComponent: () => import('./pages/main/order-component/order-component').then(m => m.OrderComponent),
        data: { breadcrumb: BreadcrumbConstant.ORDERS }
      },
      {
        path: 'maintenance',
        children: [
          {
            path: 'pizzas',
            loadComponent: () => import('./pages/main/maintenance-modules/pizza-component/pizza-component').then(m => m.PizzaComponent),
            data: { breadcrumb: BreadcrumbConstant.PIZZAS }
          },
          {
            path: 'pizza-types',
            loadComponent: () => import('./pages/main/maintenance-modules/pizza-type-component/pizza-type-component').then(m => m.PizzaTypeComponent),
            data: { breadcrumb: BreadcrumbConstant.PIZZA_TYPES }
          },
          {
            path: 'ingredients',
            loadComponent: () => import('./pages/main/maintenance-modules/ingredient-component/ingredient-component').then(m => m.IngredientComponent),
            data: { breadcrumb: BreadcrumbConstant.INGREDIENTS }
          },
        ]
      },
      {
        path: '**',
        redirectTo: '',
      }
    ]
  }
];
