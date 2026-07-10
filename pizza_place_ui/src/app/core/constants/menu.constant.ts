import { Router } from "@angular/router";
import { RouterLinkConstants } from "./router-link.constant";

export const sidebarMenu = [
  {
    url: RouterLinkConstants.APP.DASHBOARD,
    title: 'Dashboard',
    icon: 'dashboard',
    children: [],
  },
  {
    url: RouterLinkConstants.APP.ORDERS,
    title: 'Orders',
    icon: 'receipt',
    children: [],
  },
  {
    url: RouterLinkConstants.APP.MAINTENANCE.BASE,
    title: 'Maintenance',
    icon: 'table',
    children: [
      {
        url: RouterLinkConstants.APP.MAINTENANCE.PIZZAS,
        title: 'Pizzas',
        icon: 'local_pizza',
        permission: {}
      },
      {
        url: RouterLinkConstants.APP.MAINTENANCE.PIZZA_TYPES,
        title: 'Pizza Types',
        icon: 'category',
        permission: {}
      },
      {
        url: RouterLinkConstants.APP.MAINTENANCE.INGREDIENTS,
        title: 'Ingredients',
        icon: 'grocery',
        permission: {}
      }
    ]
  }
]