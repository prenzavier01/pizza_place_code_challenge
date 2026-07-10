using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace pizza_place_service;

[Table("INGREDIENTS")]
public class Ingredient
{
    [Column("ID")]
    [Key]
    public int? IngredientId { get; set; }
    [Column("NAME")]
    public string? Name { get; set; }
    [Column("STATUS")]
    public string? Status { get; set; } = "Active";
}
