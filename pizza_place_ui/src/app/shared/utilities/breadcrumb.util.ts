import { BreadcrumbConstant, RouterLinkConstants } from '@core/constants/index';
import { Breadcrumb } from '@shared/models/breadcrumb.model';

export const getBreadcrumbContent = (
  breadcrumbConstant: BreadcrumbConstant
): Breadcrumb[] => {
  const breadcrumb: Breadcrumb[] = [];
  switch (breadcrumbConstant) {
    case BreadcrumbConstant.DASHBOARD:
      breadcrumb.push(
        {
          label: 'Dashboard'
        }
      );
      break;
    case BreadcrumbConstant.ORDERS:
      breadcrumb.push(
        {
          label: 'Orders'
        }
      );
      break;
    case BreadcrumbConstant.PIZZAS:
      breadcrumb.push(
        {
          label: 'Maintenance'
        },
        {
          label: 'Pizzas'
        }
      );
      break;
    case BreadcrumbConstant.PIZZA_TYPES:
      breadcrumb.push(
        {
          label: 'Pizza Types'
        }
      );
      break;
    case BreadcrumbConstant.INGREDIENTS:
      breadcrumb.push(
        {
          label: 'Ingredients'
        }
      );
      break;
  }

  return breadcrumb;
}