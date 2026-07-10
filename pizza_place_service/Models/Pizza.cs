using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace pizza_place_service;

[Table("PIZZAS")]
public class Pizza
{
    [Column("PIZZA_ID")]
    [Key]
    public string? PizzaId { get; set; }
    [Column("PIZZA_TYPE_ID")]
    public string? PizzaTypeId { get; set; }
    [Column("SIZE")]
    public string? Size { get; set; }
    [Column("PRICE")]
    public decimal Price { get; set; }
    [Column("STATUS")]
    public string? Status { get; set; } = "Active";
}
