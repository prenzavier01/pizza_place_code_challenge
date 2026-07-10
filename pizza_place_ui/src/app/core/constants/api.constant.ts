import { environment } from "../../../environments/environment";

const baseURL = environment.apiURL;

export const DASHBOARD = {
  COUNTS: baseURL + `/dashboard/counts`,
  SALES_TRENDS: baseURL + `/dashboard/sales-trends`,
  BUSIEST_HOURS: baseURL + `/dashboard/busiest-hours`,
  CATEGORY_POPULARITY: baseURL + `/dashboard/category-popularity`,
  SIZE_DISTRIBUTION: baseURL + `/dashboard/size-distribution`,
  TOP_BOTTOM_PERFORMERS: baseURL + `/dashboard/top-bottom-performers`
}

export const ORDERS = 'orders';
export const PIZZAS = 'pizzas';
export const PIZZA_TYPES = 'pizzatypes';
export const INGREDIENTS = 'ingredients';

export function FileService(url: string) {
  const apiURL = `${baseURL}/${url}`;
  const API = {
    LIST: apiURL,
    DETAILS: (id: number) => `${apiURL}/${id}`
  }
  return API;
};