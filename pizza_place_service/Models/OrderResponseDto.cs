using System.ComponentModel.DataAnnotations;

namespace pizza_place_service;

public class OrderResponseDto
{
    public DateOnly Date { get; set; }
    public TimeOnly Time { get; set; }
    public int Quantity { get; set; }
    public string? Size { get; set; }
    public decimal Price { get; set; }
    public string? Name { get; set; }
    public string? Category { get; set; }
    public string? Ingredients { get; set; }
}
