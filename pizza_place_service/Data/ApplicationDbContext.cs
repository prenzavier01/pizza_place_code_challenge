using Microsoft.EntityFrameworkCore;

namespace pizza_place_service;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<Order> Orders { get; set; }
    public DbSet<OrderDetail> OrderDetails { get; set; }
    public DbSet<Pizza> Pizzas { get; set; }
    public DbSet<PizzaType> PizzaTypes { get; set; }
    public DbSet<Ingredient> Ingredients { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    modelBuilder.Entity<Pizza>()
        .Property(p => p.Price)
        .HasPrecision(10, 2);

    modelBuilder.Entity<OrderDetail>()
        .HasIndex(od => od.OrderId);

    modelBuilder.Entity<Pizza>()
        .HasIndex(p => p.PizzaTypeId);

    modelBuilder.Entity<Order>()
        .HasIndex(o => new { o.Date, o.Time });

    modelBuilder.Entity<PizzaType>()
        .HasIndex(pt => pt.Name);

    modelBuilder.Entity<PizzaType>()
        .HasIndex(pt => pt.Category);

    modelBuilder.Entity<Pizza>()
        .HasIndex(p => new { p.Size, p.Price });
}
}
