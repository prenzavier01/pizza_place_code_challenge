using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace pizza_place_service;

[Table("PIZZA_TYPES")]
public class PizzaType
{
    [Column("PIZZA_TYPE_ID")]
    [Key]
    public string? PizzaTypeId { get; set; }
    [Column("NAME")]
    public string? Name { get; set; }
    [Column("CATEGORY")]
    public string? Category { get; set; }
    [Column("INGREDIENTS")]
    public string? Ingredients { get; set; }
    [Column("STATUS")]
    public string? Status { get; set; } = "Active";
}
