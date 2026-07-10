global using Microsoft.EntityFrameworkCore;
global using pizza_place_service;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
     options.AddPolicy("AllowAllOrigins",
            policyBuilder => policyBuilder.AllowAnyHeader()
                .AllowAnyMethod()
                .AllowAnyOrigin()
                //.AllowCredentials()
                .SetIsOriginAllowed(_ => true)
        );
});

builder.Services.AddControllers();
builder.Services.AddOpenApi();

builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddScoped<DashboardService>();
builder.Services.AddScoped<OrdersService>();
builder.Services.AddScoped<ImportService>();
builder.Services.AddScoped<PizzasService>();
builder.Services.AddScoped<PizzaTypesService>();
builder.Services.AddScoped<IngredientsService>();

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
    try
    {
        await db.Database.ExecuteSqlRawAsync("""
            IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_ORDER_DETAILS_ORDER_ID')
            CREATE NONCLUSTERED INDEX IX_ORDER_DETAILS_ORDER_ID ON ORDER_DETAILS(ORDER_ID);
            IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_PIZZAS_PIZZA_TYPE_ID')
            CREATE NONCLUSTERED INDEX IX_PIZZAS_PIZZA_TYPE_ID ON PIZZAS(PIZZA_TYPE_ID);
            IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_ORDERS_DATE_TIME')
            CREATE NONCLUSTERED INDEX IX_ORDERS_DATE_TIME ON ORDERS([DATE],[TIME]);
            IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_PIZZA_TYPES_NAME')
            CREATE NONCLUSTERED INDEX IX_PIZZA_TYPES_NAME ON PIZZA_TYPES([NAME]);
            IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_PIZZA_TYPES_CATEGORY')
            CREATE NONCLUSTERED INDEX IX_PIZZA_TYPES_CATEGORY ON PIZZA_TYPES(CATEGORY);
            IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_PIZZAS_SIZE_PRICE')
            CREATE NONCLUSTERED INDEX IX_PIZZAS_SIZE_PRICE ON PIZZAS([SIZE],[PRICE]);
            """);
    }
    catch (Exception ex)
    {
        var logger = scope.ServiceProvider.GetRequiredService<ILogger<Program>>();
        logger.LogWarning(ex, "Failed to ensure database indexes.");
    }
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseStaticFiles();
app.MapStaticAssets();
app.MapControllers();

app.UseCors("AllowAllOrigins");

app.Run();
