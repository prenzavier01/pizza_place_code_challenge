using Microsoft.EntityFrameworkCore;

namespace pizza_place_service;

public class PizzasService
{
    private readonly ILogger<PizzasService> _logger;
    private readonly ApplicationDbContext _context;

    public PizzasService(ILogger<PizzasService> logger, ApplicationDbContext context)
    {
        _logger = logger;
        _context = context;
    }

    public async Task<(List<PizzaDto> Items, int TotalCount)> GetPizzas(
        string? searchName = null,
        string? searchCategory = null,
        string? searchSize = null,
        string? searchPrice = null,
        string? searchIngredients = null,
        string? sortBy = "name",
        string? sortDirection = "asc",
        int? offset = null,
        int? limit = null)
    {
        var query = from p in _context.Pizzas.AsNoTracking()
                    join pt in _context.PizzaTypes.AsNoTracking() on p.PizzaTypeId equals pt.PizzaTypeId into ptGroup
                    from pt in ptGroup.DefaultIfEmpty()
                    where p.Status == null || p.Status != "Deleted"
                    select new PizzaDto
                    {
                        PizzaId = p.PizzaId,
                        PizzaTypeId = p.PizzaTypeId,
                        Size = p.Size,
                        Price = p.Price,
                        Name = pt != null ? pt.Name : null,
                        Category = pt != null ? pt.Category : null,
                        Ingredients = pt != null ? pt.Ingredients : null,
                        Status = p.Status
                    };

        if (!string.IsNullOrEmpty(searchName))
        {
            query = query.Where(x => x.Name != null && x.Name.Contains(searchName));
        }

        if (!string.IsNullOrEmpty(searchCategory))
        {
            query = query.Where(x => x.Category != null && x.Category.Contains(searchCategory));
        }

        if (!string.IsNullOrEmpty(searchSize))
        {
            query = query.Where(x => x.Size != null && x.Size.Contains(searchSize));
        }

        if (!string.IsNullOrEmpty(searchPrice))
        {
            if (decimal.TryParse(searchPrice, out var priceVal))
            {
                query = query.Where(x => x.Price == priceVal);
            }
            else
            {
                query = query.Where(x => x.Price.ToString().Contains(searchPrice));
            }
        }

        if (!string.IsNullOrEmpty(searchIngredients))
        {
            query = query.Where(x => x.Ingredients != null && x.Ingredients.Contains(searchIngredients));
        }

        query = ((sortBy ?? string.Empty).ToLower(), (sortDirection ?? string.Empty).ToLower()) switch
        {
            ("size", "asc") => query.OrderBy(x => x.Size),
            ("size", "desc") => query.OrderByDescending(x => x.Size),
            ("price", "asc") => query.OrderBy(x => x.Price),
            ("price", "desc") => query.OrderByDescending(x => x.Price),
            ("name", "desc") => query.OrderByDescending(x => x.Name),
            ("category", "asc") => query.OrderBy(x => x.Category),
            ("category", "desc") => query.OrderByDescending(x => x.Category),
            ("ingredients", "asc") => query.OrderBy(x => x.Ingredients),
            ("ingredients", "desc") => query.OrderByDescending(x => x.Ingredients),
            _ => query.OrderBy(x => x.Name)
        };

        _context.Database.SetCommandTimeout(60);

        var countQuery = from p in _context.Pizzas
                         where p.Status == null || p.Status != "Deleted"
                         select p;
        var totalCount = await countQuery.CountAsync();

        if (offset.HasValue && limit.HasValue && offset.Value >= 0 && limit.Value > 0)
        {
            query = query.Skip(offset.Value).Take(limit.Value);
        }
        else
        {
            query = query.Skip(0).Take(10);
        }

        var items = await query.AsNoTracking().ToListAsync();
        _context.Database.SetCommandTimeout(null);
        return (items, totalCount);
    }

    public async Task<PizzaDto?> GetPizzaById(string id)
    {
        var pizza = await _context.Pizzas.AsNoTracking().FirstOrDefaultAsync(p => p.PizzaId == id);
        if (pizza == null || pizza.Status == "Deleted")
        {
            return null;
        }

        var pizzaType = await _context.PizzaTypes.AsNoTracking().FirstOrDefaultAsync(pt => pt.PizzaTypeId == pizza.PizzaTypeId);

        return new PizzaDto
        {
            PizzaId = pizza.PizzaId,
            PizzaTypeId = pizza.PizzaTypeId,
            Size = pizza.Size,
            Price = pizza.Price,
            Name = pizzaType != null ? pizzaType.Name : null,
            Category = pizzaType != null ? pizzaType.Category : null,
            Ingredients = pizzaType != null ? pizzaType.Ingredients : null,
            Status = pizza.Status
        };
    }

    public async Task<PizzaDto> CreatePizza(Pizza pizza)
    {
        pizza.Status = "active";
        _context.Pizzas.Add(pizza);
        await _context.SaveChangesAsync();

        var pizzaType = await _context.PizzaTypes.AsNoTracking().FirstOrDefaultAsync(pt => pt.PizzaTypeId == pizza.PizzaTypeId);

        return new PizzaDto
        {
            PizzaId = pizza.PizzaId,
            PizzaTypeId = pizza.PizzaTypeId,
            Size = pizza.Size,
            Price = pizza.Price,
            Name = pizzaType != null ? pizzaType.Name : null,
            Category = pizzaType != null ? pizzaType.Category : null,
            Ingredients = pizzaType != null ? pizzaType.Ingredients : null,
            Status = pizza.Status
        };
    }

    public async Task<PizzaDto?> UpdatePizza(string id, Pizza updatedPizza)
    {
        var pizza = await _context.Pizzas.FirstOrDefaultAsync(p => p.PizzaId == id);
        if (pizza == null || pizza.Status == "Deleted")
        {
            return null;
        }

        pizza.PizzaTypeId = updatedPizza.PizzaTypeId;
        pizza.Size = updatedPizza.Size;
        pizza.Price = updatedPizza.Price;

        await _context.SaveChangesAsync();

        var pizzaType = await _context.PizzaTypes.AsNoTracking().FirstOrDefaultAsync(pt => pt.PizzaTypeId == pizza.PizzaTypeId);

        return new PizzaDto
        {
            PizzaId = pizza.PizzaId,
            PizzaTypeId = pizza.PizzaTypeId,
            Size = pizza.Size,
            Price = pizza.Price,
            Name = pizzaType != null ? pizzaType.Name : null,
            Category = pizzaType != null ? pizzaType.Category : null,
            Ingredients = pizzaType != null ? pizzaType.Ingredients : null,
            Status = pizza.Status
        };
    }

    public async Task<bool> SoftDeletePizza(string id)
    {
        var pizza = await _context.Pizzas.FirstOrDefaultAsync(p => p.PizzaId == id);
        if (pizza == null || pizza.Status == "Deleted")
        {
            return false;
        }

        pizza.Status = "Deleted";
        await _context.SaveChangesAsync();
        return true;
    }
}
