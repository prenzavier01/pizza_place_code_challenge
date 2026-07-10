using Microsoft.EntityFrameworkCore;

namespace pizza_place_service;

public class PizzaTypesService
{
    private readonly ILogger<PizzaTypesService> _logger;
    private readonly ApplicationDbContext _context;

    public PizzaTypesService(ILogger<PizzaTypesService> logger, ApplicationDbContext context)
    {
        _logger = logger;
        _context = context;
    }

    public async Task<(List<PizzaTypeDto> Items, int TotalCount)> GetPizzaTypes(
        string? searchName = null,
        string? searchCategory = null,
        string? searchIngredients = null,
        string? sortBy = "name",
        string? sortDirection = "asc",
        int? offset = null,
        int? limit = null)
    {
        var query = from pt in _context.PizzaTypes.AsNoTracking()
                    where pt.Status == null || pt.Status != "Deleted"
                    select new PizzaTypeDto
                    {
                        PizzaTypeId = pt.PizzaTypeId,
                        Name = pt.Name,
                        Category = pt.Category,
                        Ingredients = pt.Ingredients,
                        Status = pt.Status
                    };

        if (!string.IsNullOrEmpty(searchName))
        {
            query = query.Where(x => x.Name != null && x.Name.Contains(searchName));
        }

        if (!string.IsNullOrEmpty(searchCategory))
        {
            query = query.Where(x => x.Category != null && x.Category.Contains(searchCategory));
        }

        if (!string.IsNullOrEmpty(searchIngredients))
        {
            query = query.Where(x => x.Ingredients != null && x.Ingredients.Contains(searchIngredients));
        }

        query = ((sortBy ?? string.Empty).ToLower(), (sortDirection ?? string.Empty).ToLower()) switch
        {
            ("category", "asc") => query.OrderBy(x => x.Category),
            ("category", "desc") => query.OrderByDescending(x => x.Category),
            ("ingredients", "asc") => query.OrderBy(x => x.Ingredients),
            ("ingredients", "desc") => query.OrderByDescending(x => x.Ingredients),
            ("name", "desc") => query.OrderByDescending(x => x.Name),
            _ => query.OrderBy(x => x.Name)
        };

        _context.Database.SetCommandTimeout(60);

        var countQuery = from pt in _context.PizzaTypes
                         where pt.Status == null || pt.Status != "Deleted"
                         select pt;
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

    public async Task<PizzaTypeDto?> GetPizzaTypeById(string id)
    {
        var pizzaType = await _context.PizzaTypes.AsNoTracking().FirstOrDefaultAsync(pt => pt.PizzaTypeId == id);
        if (pizzaType == null || pizzaType.Status == "Deleted")
        {
            return null;
        }

        return new PizzaTypeDto
        {
            PizzaTypeId = pizzaType.PizzaTypeId,
            Name = pizzaType.Name,
            Category = pizzaType.Category,
            Ingredients = pizzaType.Ingredients,
            Status = pizzaType.Status
        };
    }

    public async Task<PizzaTypeDto> CreatePizzaType(PizzaType pizzaType)
    {
        pizzaType.Status = "active";
        _context.PizzaTypes.Add(pizzaType);
        await _context.SaveChangesAsync();

        return new PizzaTypeDto
        {
            PizzaTypeId = pizzaType.PizzaTypeId,
            Name = pizzaType.Name,
            Category = pizzaType.Category,
            Ingredients = pizzaType.Ingredients,
            Status = pizzaType.Status
        };
    }

    public async Task<PizzaTypeDto?> UpdatePizzaType(string id, PizzaType updatedPizzaType)
    {
        var pizzaType = await _context.PizzaTypes.FirstOrDefaultAsync(pt => pt.PizzaTypeId == id);
        if (pizzaType == null || pizzaType.Status == "Deleted")
        {
            return null;
        }

        pizzaType.Name = updatedPizzaType.Name;
        pizzaType.Category = updatedPizzaType.Category;
        pizzaType.Ingredients = updatedPizzaType.Ingredients;

        await _context.SaveChangesAsync();

        return new PizzaTypeDto
        {
            PizzaTypeId = pizzaType.PizzaTypeId,
            Name = pizzaType.Name,
            Category = pizzaType.Category,
            Ingredients = pizzaType.Ingredients,
            Status = pizzaType.Status
        };
    }

    public async Task<bool> SoftDeletePizzaType(string id)
    {
        var pizzaType = await _context.PizzaTypes.FirstOrDefaultAsync(pt => pt.PizzaTypeId == id);
        if (pizzaType == null || pizzaType.Status == "Deleted")
        {
            return false;
        }

        pizzaType.Status = "Deleted";
        await _context.SaveChangesAsync();
        return true;
    }
}
