import { DatePipe, DecimalPipe } from '@angular/common';
import { AfterViewInit, Component, inject } from '@angular/core';
import { RouterLinkConstants } from '@core/constants';
import { DashboardService } from '@core/services/main-services/dashboard-service/dashboard-service';
import { ngZorroModules } from '@shared/imports/ngzorro.import';
import { CurrencyPipe } from '@shared/pipes/currency.pipe';
import type { EChartsCoreOption, EChartsInitOpts } from 'echarts/core';
import { BarChart, LineChart, PieChart } from 'echarts/charts';
import * as echarts from 'echarts/core';
import { NgxEchartsDirective, provideEchartsCore } from 'ngx-echarts';
import { GridComponent, LegendComponent, TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import { FormsModule } from '@angular/forms';
echarts.use([PieChart, LineChart, BarChart, GridComponent, CanvasRenderer, TooltipComponent, LegendComponent]);

@Component({
  selector: 'app-dashboard-component',
  imports: [
    FormsModule,
    ...ngZorroModules,
    CurrencyPipe,
    DecimalPipe,
    NgxEchartsDirective
  ],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.scss',
  providers: [
    DatePipe,
    provideEchartsCore({ echarts })
  ]
})
export class DashboardComponent implements AfterViewInit {
  service = inject(DashboardService);
  datePipe = inject(DatePipe);
  initOptions: EChartsInitOpts = {
    height: '250px',
  }
  trendOptions: EChartsCoreOption = {
    legend: {
      data: ['Revenue', 'Orders'],
      align: 'left',
    },
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: []
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: 'Revenue',
        type: 'line',
        data: [],
      },
      {
        name: 'Orders',
        type: 'line',
        data: [],
      },
    ]
  };

  busiestHoursOption: EChartsCoreOption = {
    legend: {
      data: ['Order Count'],
      align: 'left',
    },
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: []
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: 'Order Count',
        type: 'bar',
        data: [],
      },
    ]
  };

  categoryPopularityOption: EChartsCoreOption = {
    legend: {
      bottom: '5%',
      left: 'center'
    },
    tooltip: {
      trigger: 'item'
    },
    series: [
      {
        name: 'Category',
        type: 'pie',
        radius: ['40%', '70%'],
        data: [],
      },
    ]
  };

  sizeDistributionOption: EChartsCoreOption = {
    legend: {
      bottom: '5%',
      left: 'center'
    },
    tooltip: {
      trigger: 'item'
    },
    series: [
      {
        name: 'Size',
        type: 'pie',
        radius: ['40%', '70%'],
        data: [],
      },
    ]
  };

  topOption: EChartsCoreOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {},
    xAxis: {
      type: 'value'
    },
    yAxis: {
      type: 'category',
      data: ['Top 1', 'Top 2', 'Top 3', 'Top 4', 'Top 5']
    },
    series: []
  };

  bottomOption: EChartsCoreOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {},
    xAxis: {
      type: 'value'
    },
    yAxis: {
      type: 'category',
      data: ['Top 1', 'Top 2', 'Top 3', 'Top 4', 'Top 5']
    },
    series: []
  };

  readonly ROUTER_LINK = RouterLinkConstants;

  counts: any = [];
  duesin7days = [];
  duesOver6months = [];
  loanTrends: any = [];
  yearWise: any = [];

  monthFormat = 'yyyy-MM';
  currentDate = new Date();

  constructor() {
    this.getCounts();
  }

  ngAfterViewInit(): void {
    this.getSalesTrends();
    this.getBusiestHours();
    this.getCategoryPopularity();
    this.getSizeDistribution();
    this.getTopBottomPerformers();
  }

  getCounts() {
    this.service.getCounts().subscribe({
      next: response => {
        this.counts = response['data'];
      }
    })
  }

  getSalesTrends() {
    const selectedDate = this.datePipe.transform(this.currentDate, this.monthFormat);
    this.service.getSalesTrends({ date: selectedDate }).subscribe({
      next: response => {
        const data = response['data'];
        const revenueData = data.map((item: any) => item.revenue);
        const ordersData = data.map((item: any) => item.orders);
        this.trendOptions = {
          legend: {
            data: ['Revenue', 'Orders'],
            align: 'left',
          },
          tooltip: {
            trigger: 'axis'
          },
          xAxis: {
            type: 'category',
            data: data.map((item: any) => item.date)
          },
          yAxis: {
            type: 'value'
          },
          series: [
            {
              name: 'Revenue',
              type: 'line',
              data: revenueData,
            },
            {
              name: 'Orders',
              type: 'line',
              data: ordersData,
            },
          ]
        };
      }
    })
  }

  getBusiestHours() {
    this.service.getBusiestHours().subscribe({
      next: response => {
        const data = response['data'];
        this.busiestHoursOption = {
          legend: {
            data: ['Order Count'],
            align: 'left',
          },
          tooltip: {
            trigger: 'axis'
          },
          xAxis: {
            type: 'category',
            data: data.map((item: any) => item.hour + ':00')
          },
          yAxis: {
            type: 'value'
          },
          series: [
            {
              name: 'Order Count',
              type: 'bar',
              data: data.map((item: any) => item.orderCount),
            },
          ]
        };
      }
    })
  }

  getCategoryPopularity() {
    this.service.getCategoryPopularity().subscribe({
      next: response => {
        const data = response['data'];
        this.categoryPopularityOption = {
          tooltip: {
            trigger: 'item'
          },
          series: [
            {
              name: 'Category',
              type: 'pie',
              radius: ['40%', '70%'],
              data: data.map((item: any) => {
                return {
                  value: item.revenue,
                  name: item.category,
                }
              }),
            },
          ]
        };
      }
    })
  }

  getSizeDistribution() {
    this.service.getSizeDistribution().subscribe({
      next: response => {
        const data = response['data'];
        this.sizeDistributionOption = {
          tooltip: {
            trigger: 'item'
          },
          series: [
            {
              name: 'Size',
              type: 'pie',
              radius: ['40%', '70%'],
              data: data.map((item: any) => {
                return {
                  value: item.salesVolume,
                  name: item.size,
                }
              }),
            },
          ]
        };
      }
    })
  }

  getTopBottomPerformers() {
    this.service.getTopBottomPerformers().subscribe({
      next: response => {
        const data = response['data'];
        this.topOption = {
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            }
          },
          legend: {},
          xAxis: {
            type: 'value'
          },
          yAxis: {
            type: 'category',
            data: data.topPerformers.map((item: any) => item.pizzaName)
          },
          series: [
            {
              type: 'bar',
              stack: 'total',
              label: {
                show: true
              },
              emphasis: {
                focus: 'series'
              },
              data: data.topPerformers.map((item: any) => item.totalSold)
            }
          ]
        };
        this.bottomOption = {
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            }
          },
          legend: {},
          xAxis: {
            type: 'value'
          },
          yAxis: {
            type: 'category',
            data: data.bottomPerformers.map((item: any) => item.pizzaName)
          },
          series: [
            {
              type: 'bar',
              stack: 'total',
              label: {
                show: true
              },
              emphasis: {
                focus: 'series'
              },
              data: data.bottomPerformers.map((item: any) => item.totalSold)
            }
          ]
        };
      }
    })
  }
}
