using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace pizza_place_service;

[Table("ORDERS")]
public class Order
{
    [Column("ID")]
    [Key]
    public int OrderId { get; set; }
    [Column("DATE")]
    public DateOnly Date { get; set; }
    [Column("TIME")]
    public TimeOnly Time { get; set; }

}