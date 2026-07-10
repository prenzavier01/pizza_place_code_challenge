using Microsoft.EntityFrameworkCore;

namespace pizza_place_service;

public class IngredientsService
{
    private readonly ILogger<IngredientsService> _logger;
    private readonly ApplicationDbContext _context;

    public IngredientsService(ILogger<IngredientsService> logger, ApplicationDbContext context)
    {
        _logger = logger;
        _context = context;
    }

    public async Task<(List<IngredientDto> Items, int TotalCount)> GetIngredients(
        string? searchName = null,
        string? sortBy = "name",
        string? sortDirection = "asc",
        int? offset = null,
        int? limit = null)
    {
        var query = from i in _context.Ingredients.AsNoTracking()
                    where i.Status == null || i.Status.ToLower() != "Deleted"
                    select new IngredientDto
                    {
                        IngredientId = i.IngredientId,
                        Name = i.Name,
                        Status = i.Status
                    };

        if (!string.IsNullOrEmpty(searchName))
        {
            query = query.Where(x => x.Name != null && x.Name.Contains(searchName));
        }

        query = ((sortBy ?? string.Empty).ToLower(), (sortDirection ?? string.Empty).ToLower()) switch
        {
            ("name", "desc") => query.OrderByDescending(x => x.Name),
            _ => query.OrderBy(x => x.Name)
        };

        _context.Database.SetCommandTimeout(60);

        var countQuery = from i in _context.Ingredients
                         where i.Status == null || i.Status.ToLower() != "Deleted"
                         select i;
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

    public async Task<IngredientDto?> GetIngredientById(int id)
    {
        var ingredient = await _context.Ingredients.AsNoTracking().FirstOrDefaultAsync(i => i.IngredientId == id);
        if (ingredient == null || ingredient.Status!.ToLower() == "Deleted")
        {
            return null;
        }

        return new IngredientDto
        {
            IngredientId = ingredient.IngredientId,
            Name = ingredient.Name,
            Status = ingredient.Status
        };
    }

    public async Task<IngredientDto> CreateIngredient(Ingredient ingredient)
    {
        ingredient.Status = "Active";
        _context.Ingredients.Add(ingredient);
        await _context.SaveChangesAsync();

        return new IngredientDto
        {
            IngredientId = ingredient.IngredientId,
            Name = ingredient.Name,
            Status = ingredient.Status
        };
    }

    public async Task<IngredientDto?> UpdateIngredient(int id, Ingredient updatedIngredient)
    {
        var ingredient = await _context.Ingredients.FirstOrDefaultAsync(i => i.IngredientId == id);
        if (ingredient == null || ingredient.Status!.ToLower() == "Deleted")
        {
            return null;
        }

        ingredient.Name = updatedIngredient.Name;

        await _context.SaveChangesAsync();

        return new IngredientDto
        {
            IngredientId = ingredient.IngredientId,
            Name = ingredient.Name,
            Status = ingredient.Status
        };
    }

    public async Task<bool> SoftDeleteIngredient(int id)
    {
        var ingredient = await _context.Ingredients.FirstOrDefaultAsync(i => i.IngredientId == id);
        if (ingredient == null || ingredient.Status!.ToLower() == "Deleted")
        {
            return false;
        }

        ingredient.Status = "Deleted";
        await _context.SaveChangesAsync();
        return true;
    }
}
