import { inject, Injectable } from '@angular/core';
import { DASHBOARD } from '@core/constants';
import { HttpService } from '@core/services/http-service/http-service';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  httpService = inject(HttpService);

  getCounts(){
    return this.httpService.get(DASHBOARD.COUNTS, null);
  }

  getSalesTrends(params?: any){
    return this.httpService.get(DASHBOARD.SALES_TRENDS, params);
  }

  getBusiestHours(){
    return this.httpService.get(DASHBOARD.BUSIEST_HOURS, null);
  }

  getCategoryPopularity(){
    return this.httpService.get(DASHBOARD.CATEGORY_POPULARITY, null);
  }

  getSizeDistribution(){
    return this.httpService.get(DASHBOARD.SIZE_DISTRIBUTION, null);
  }

  getTopBottomPerformers(){
    return this.httpService.get(DASHBOARD.TOP_BOTTOM_PERFORMERS, null);
  }
}
