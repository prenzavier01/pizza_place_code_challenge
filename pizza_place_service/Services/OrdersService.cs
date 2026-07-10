namespace pizza_place_service;

public class OrdersService
{
    private readonly ILogger<OrdersService> _logger;
    private readonly ApplicationDbContext _context;

    public OrdersService(ILogger<OrdersService> logger, ApplicationDbContext context)
    {
        _logger = logger;
        _context = context;
    }

    public async Task<(List<OrderResponseDto> Items, int TotalCount)> GetOrders(
        string? date = null,
        string? time = null,
        string? quantity = null,
        string? size = null,
        string? price = null,
        string? name = null,
        string? category = null,
        string? ingredients = null,
        string? sortBy = "date",
        string? sortDirection = "asc",
        int? offset = null,
        int? limit = null)
    {
        var query = from o in _context.Orders.AsNoTracking()
                    join od in _context.OrderDetails.AsNoTracking() on o.OrderId equals od.OrderId into odGroup
                    from od in odGroup.DefaultIfEmpty()
                    join p in _context.Pizzas.AsNoTracking() on od.PizzaId equals p.PizzaId into pGroup
                    from p in pGroup.DefaultIfEmpty()
                    join pt in _context.PizzaTypes.AsNoTracking() on p.PizzaTypeId equals pt.PizzaTypeId into ptGroup
                    from pt in ptGroup.DefaultIfEmpty()
                    select new OrderResponseDto
                    {
                        Date = o.Date,
                        Time = o.Time,
                        Quantity = od != null ? od.Quantity : 0,
                        Size = p != null ? p.Size : null,
                        Price = p != null ? p.Price : 0,
                        Name = pt != null ? pt.Name : null,
                        Category = pt != null ? pt.Category : null,
                        Ingredients = pt != null ? pt.Ingredients : null
                    };

        if (!string.IsNullOrEmpty(date))
        {
            if (DateOnly.TryParse(date, out var dateVal))
            {
                query = query.Where(x => x.Date == dateVal);
            }
            else
            {
                query = query.Where(x => x.Date.ToString().Contains(date));
            }
        }

        if (!string.IsNullOrEmpty(time))
        {
            if (TimeOnly.TryParse(time, out var timeVal))
            {
                query = query.Where(x => x.Time == timeVal);
            }
            else
            {
                query = query.Where(x => x.Time.ToString().Contains(time));
            }
        }

        if (!string.IsNullOrEmpty(quantity))
        {
            if (int.TryParse(quantity, out var qtyVal))
            {
                query = query.Where(x => x.Quantity == qtyVal);
            }
            else
            {
                query = query.Where(x => x.Quantity.ToString().Contains(quantity));
            }
        }

        if (!string.IsNullOrEmpty(size))
        {
            query = query.Where(x => x.Size != null && x.Size.Contains(size));
        }

        if (!string.IsNullOrEmpty(price))
        {
            if (decimal.TryParse(price, out var priceVal))
            {
                query = query.Where(x => x.Price == priceVal);
            }
            else
            {
                query = query.Where(x => x.Price.ToString().Contains(price));
            }
        }

        if (!string.IsNullOrEmpty(name))
        {
            query = query.Where(x => x.Name != null && x.Name.Contains(name));
        }

        if (!string.IsNullOrEmpty(category))
        {
            query = query.Where(x => x.Category != null && x.Category.Contains(category));
        }

        if (!string.IsNullOrEmpty(ingredients))
        {
            query = query.Where(x => x.Ingredients != null && x.Ingredients.Contains(ingredients));
        }

        query = ((sortBy ?? string.Empty).ToLower(), (sortDirection ?? string.Empty).ToLower()) switch
        {
            ("date", "desc") => query.OrderByDescending(x => x.Date).ThenByDescending(x => x.Time),
            ("quantity", "asc") => query.OrderBy(x => x.Quantity),
            ("quantity", "desc") => query.OrderByDescending(x => x.Quantity),
            ("size", "asc") => query.OrderBy(x => x.Size),
            ("size", "desc") => query.OrderByDescending(x => x.Size),
            ("price", "asc") => query.OrderBy(x => x.Price),
            ("price", "desc") => query.OrderByDescending(x => x.Price),
            ("name", "asc") => query.OrderBy(x => x.Name),
            ("name", "desc") => query.OrderByDescending(x => x.Name),
            ("category", "asc") => query.OrderBy(x => x.Category),
            ("category", "desc") => query.OrderByDescending(x => x.Category),
            ("ingredients", "asc") => query.OrderBy(x => x.Ingredients),
            ("ingredients", "desc") => query.OrderByDescending(x => x.Ingredients),
            _ => query.OrderBy(x => x.Date).ThenBy(x => x.Time)
        };

        _context.Database.SetCommandTimeout(120);

        var totalCount = await query.CountAsync();

        if (offset.HasValue && limit.HasValue && offset.Value >= 0 && limit.Value > 0)
        {
            query = query.Skip(offset.Value).Take(limit.Value);
        }
        else
        {
            query = query.Take(10);
        }

        var items = await query.AsNoTracking().ToListAsync();
        _context.Database.SetCommandTimeout(null);
        return (items, totalCount);
    }
}
