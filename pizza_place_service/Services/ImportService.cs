using CsvHelper;
using CsvHelper.Configuration;
using Microsoft.EntityFrameworkCore;
using System.Globalization;

namespace pizza_place_service;

public class ImportService
{
    private readonly ILogger<ImportService> _logger;
    private readonly ApplicationDbContext _context;

    public ImportService(ILogger<ImportService> logger, ApplicationDbContext context)
    {
        _logger = logger;
        _context = context;
    }

    public async Task<ImportResult> ImportOrdersAsync(IFormFile file)
    {
        return await ImportCsvAsync(file, async records =>
        {
            await _context.Orders.AddRangeAsync(records);
            await _context.SaveChangesAsync();
        }, new OrderMap());
    }

    public async Task<ImportResult> ImportOrderDetailsAsync(IFormFile file)
    {
        return await ImportCsvAsync(file, async records =>
        {
            await _context.OrderDetails.AddRangeAsync(records);
            await _context.SaveChangesAsync();
        }, new OrderDetailMap());
    }

    public async Task<ImportResult> ImportPizzasAsync(IFormFile file)
    {
        return await ImportCsvAsync(file, async records =>
        {
            await _context.Pizzas.AddRangeAsync(records);
            await _context.SaveChangesAsync();
        }, new PizzaMap());
    }

    public async Task<ImportResult> ImportPizzaTypesAsync(IFormFile file)
    {
        return await ImportCsvAsync(file, async records =>
        {
            await _context.PizzaTypes.AddRangeAsync(records);
            await _context.SaveChangesAsync();
        }, new PizzaTypeMap());
    }

    private async Task<ImportResult> ImportCsvAsync<T>(IFormFile file, Func<IEnumerable<T>, Task> saveAction, ClassMap<T> classMap) where T : class
    {
        var result = new ImportResult();

        try
        {
            using var reader = new StreamReader(file.OpenReadStream());
            using var csv = new CsvReader(reader, CultureInfo.InvariantCulture);
            
            csv.Context.RegisterClassMap(classMap);
            var records = csv.GetRecords<T>().ToList();
            result.TotalRecords = records.Count;

            if (records.Any())
            {
                await saveAction(records);
                result.Success = true;
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to import CSV for {EntityType}", typeof(T).Name);
            result.ErrorMessage = ex.Message;
        }

        return result;
    }
}

public class ImportResult
{
    public bool Success { get; set; }
    public int TotalRecords { get; set; }
    public string? ErrorMessage { get; set; }
}

public class UppercaseHeaderMap<T> : ClassMap<T> where T : class
{
    public UppercaseHeaderMap()
    {
        var properties = typeof(T).GetProperties();
        foreach (var property in properties)
        {
            var headerName = ToSnakeCase(property.Name);
            Map(typeof(T), property).Name(headerName);
        }
    }

    private static string ToSnakeCase(string str)
    {
        if (string.IsNullOrEmpty(str))
            return str;

        var sb = new System.Text.StringBuilder();
        for (int i = 0; i < str.Length; i++)
        {
            char c = str[i];
            if (char.IsUpper(c) && i > 0)
            {
                sb.Append('_');
            }
            sb.Append(char.ToLowerInvariant(c));
        }
        return sb.ToString();
    }
}

public class OrderMap : ClassMap<Order>
{
    public OrderMap()
    {
        Map(m => m.OrderId).Name("order_id");
        Map(m => m.Date).Name("date");
        Map(m => m.Time).Name("time");
    }
}

public class OrderDetailMap : ClassMap<OrderDetail>
{
    public OrderDetailMap()
    {
        Map(m => m.OrderDetailsId).Name("order_details_id");
        Map(m => m.OrderId).Name("order_id");
        Map(m => m.PizzaId).Name("pizza_id");
        Map(m => m.Quantity).Name("quantity");
    }
}

public class PizzaMap : ClassMap<Pizza>
{
    public PizzaMap()
    {
        Map(m => m.PizzaId).Name("pizza_id");
        Map(m => m.PizzaTypeId).Name("pizza_type_id");
        Map(m => m.Size).Name("size");
        Map(m => m.Price).Name("price");
    }
}

public class PizzaTypeMap : ClassMap<PizzaType>
{
    public PizzaTypeMap()
    {
        Map(m => m.PizzaTypeId).Name("pizza_type_id");
        Map(m => m.Name).Name("name");
        Map(m => m.Category).Name("category");
        Map(m => m.Ingredients).Name("ingredients");
    }
}
