import { inject, Injectable } from '@angular/core';
import { FileService, INGREDIENTS } from '@core/constants';
import { HttpService } from '@core/services/http-service/http-service';

@Injectable({
  providedIn: 'root',
})
export class IngredientService {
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
    return this.httpService.get(FileService(INGREDIENTS).LIST, params);
  }

  getByID(id: number) {
    return this.httpService.get(FileService(INGREDIENTS).DETAILS(id), null);
  }

  create(params: any) {
    return this.httpService.post(FileService(INGREDIENTS).LIST, params);
  }

  update(id: number, params: any) {
    return this.httpService.put(FileService(INGREDIENTS).DETAILS(id), params);
  }

  delete(id: number) {
    return this.httpService.delete(FileService(INGREDIENTS).DETAILS(id));
  }
}
