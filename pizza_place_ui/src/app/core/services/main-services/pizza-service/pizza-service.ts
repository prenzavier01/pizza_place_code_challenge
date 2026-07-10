import { inject, Injectable } from '@angular/core';
import { FileService, PIZZAS } from '@core/constants';
import { HttpService } from '@core/services/http-service/http-service';

@Injectable({
  providedIn: 'root',
})
export class PizzaService {
   httpService = inject(HttpService);

  get(filter?: any, sort?: any, page?: any, skip?: boolean) {
    const params: any | null = {};
    if (filter && Object.keys(filter).length > 0) {
      Object.assign(params, filter);
    }
    if (sort) {
      params.sortBy = sort.sortBy;
      params.sortDirection = sort.sortDir;
    }
    if (page) {
      params.offset = page.offset;
      params.limit = page.limit;
    }
    return this.httpService.get(FileService(PIZZAS).LIST, params);
  }

  getByID(id: number) {
    return this.httpService.get(FileService(PIZZAS).DETAILS(id), null);
  }
  
  create(params: any) {
    return this.httpService.post(FileService(PIZZAS).LIST, params);
  }
  
  update(id: number, params: any) {
    return this.httpService.put(FileService(PIZZAS).DETAILS(id), params);
  }
  
  delete(id: number) {
    return this.httpService.delete(FileService(PIZZAS).DETAILS(id));
  }
}
