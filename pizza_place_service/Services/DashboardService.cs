using Microsoft.EntityFrameworkCore;

namespace pizza_place_service;

public class DashboardService
{
  private readonly ILogger<DashboardService> _logger;
  private readonly ApplicationDbContext _context;

  public DashboardService(ILogger<DashboardService> logger, ApplicationDbContext context)
  {
    _logger = logger;
    _context = context;
  }

  public async Task<DashboardCountResponse> GetKPI()
  {
    var totalRevenue = await _context.OrderDetails.Join(
      _context.Pizzas,
      orderDetail => orderDetail.PizzaId,
      pizza => pizza.PizzaId, (orderDetail, pizza) => new { orderDetail.Quantity, pizza.Price }).SumAsync(x => x.Quantity * x.Price);
    var totalOrders = await _context.Orders.CountAsync();
    var totalAOV = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    var totalPizzaSold = await _context.OrderDetails.SumAsync(od => od.Quantity);

    return new DashboardCountResponse
    {
      TotalRevenueCount = Math.Round(totalRevenue, 2),
      TotalOrdersCount = totalOrders,
      TotalAOVCount = Math.Round(totalAOV, 2),
      TotalPizzaSoldCount = totalPizzaSold
    };
  }

  public async Task<List<SalesTrendResponse>> GetSalesTrendsAsync(string date)
  {
    string target = date ?? DateTime.Now.ToString("yyyy-MM");
    var targetDate = DateTime.ParseExact(target, "yyyy-MM", null);
    var startDate = new DateOnly(targetDate.Year, targetDate.Month, 1);
    var endDate = startDate.AddMonths(1);

    var query = from o in _context.Orders.AsNoTracking()
                where o.Date >= startDate && o.Date < endDate
                join od in _context.OrderDetails.AsNoTracking() on o.OrderId equals od.OrderId
                join p in _context.Pizzas.AsNoTracking() on od.PizzaId equals p.PizzaId
                group new { o, od, p } by o.Date into g
                select new SalesTrendResponse
                {
                  Date = g.Key,
                  Revenue = g.Sum(x => x.od.Quantity * x.p.Price),
                  Orders = g.Select(x => x.o.OrderId).Distinct().Count()
                };

    _context.Database.SetCommandTimeout(60);
    var result = await query.OrderBy(x => x.Date).ToListAsync();
    _context.Database.SetCommandTimeout(null);
    return result;
  }

  public async Task<List<BusiestHourResponse>> GetBusiestHoursAsync()
  {
    var query = from o in _context.Orders.AsNoTracking()
                join od in _context.OrderDetails.AsNoTracking() on o.OrderId equals od.OrderId
                group od by o.Time.Hour into g
                select new BusiestHourResponse
                {
                  Hour = g.Key,
                  OrderCount = g.Count()
                };

    _context.Database.SetCommandTimeout(60);
    var result = await query.OrderBy(x => x.Hour).ToListAsync();
    _context.Database.SetCommandTimeout(null);
    return result;
  }

  public async Task<List<CategoryPopularityResponse>> GetCategoryPopularityAsync()
  {
    var query = from od in _context.OrderDetails.AsNoTracking()
                join p in _context.Pizzas.AsNoTracking() on od.PizzaId equals p.PizzaId
                join pt in _context.PizzaTypes.AsNoTracking() on p.PizzaTypeId equals pt.PizzaTypeId
                group new { od, p } by pt.Category into g
                select new CategoryPopularityResponse
                {
                  Category = g.Key,
                  Revenue = g.Sum(x => x.od.Quantity * x.p.Price),
                  TotalSales = g.Sum(x => x.od.Quantity)
                };

    _context.Database.SetCommandTimeout(60);
    var result = await query.OrderByDescending(x => x.Revenue).ToListAsync();
    _context.Database.SetCommandTimeout(null);
    return result;
  }

  public async Task<List<SizeDistributionResponse>> GetSizeDistributionAsync()
  {
    var query = from od in _context.OrderDetails.AsNoTracking()
                join p in _context.Pizzas.AsNoTracking() on od.PizzaId equals p.PizzaId
                group od by p.Size into g
                select new SizeDistributionResponse
                {
                  Size = g.Key,
                  SalesVolume = g.Sum(x => x.Quantity)
                };

    _context.Database.SetCommandTimeout(60);
    var result = await query.OrderByDescending(x => x.SalesVolume).ToListAsync();
    _context.Database.SetCommandTimeout(null);
    return result;
  }

  public async Task<(List<TopBottomPerformersResponse> Top, List<TopBottomPerformersResponse> Bottom)> GetTopBottomPerformersAsync()
  {
    var query = from od in _context.OrderDetails.AsNoTracking()
                join p in _context.Pizzas.AsNoTracking() on od.PizzaId equals p.PizzaId
                join pt in _context.PizzaTypes.AsNoTracking() on p.PizzaTypeId equals pt.PizzaTypeId
                group od by pt.Name into g
                select new TopBottomPerformersResponse
                {
                  PizzaName = g.Key,
                  TotalSold = g.Sum(x => x.Quantity)
                };

    var all = await query.OrderByDescending(x => x.TotalSold).ToListAsync();
    var top = all.Take(5).ToList();
    var bottom = all.TakeLast(5).ToList();

    return (top, bottom);
  }
}
