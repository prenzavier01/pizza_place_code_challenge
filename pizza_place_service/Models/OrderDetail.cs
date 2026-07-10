using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace pizza_place_service;

[Table("ORDER_DETAILS")]
public class OrderDetail
{
    [Column("ORDER_DETAILS_ID")]
    [Key]
    public int OrderDetailsId { get; set; }
    [Column("ORDER_ID")]
    public int OrderId { get; set; }
    [Column("PIZZA_ID")]
    public string? PizzaId { get; set; }
    [Column("QUANTITY")]
    public int Quantity { get; set; }
}
