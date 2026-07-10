namespace pizza_place_service;

public class PizzaDto
{
    public string? PizzaId { get; set; }
    public string? PizzaTypeId { get; set; }
    public string? Size { get; set; }
    public decimal Price { get; set; }
    public string? Name { get; set; }
    public string? Category { get; set; }
    public string? Ingredients { get; set; }
    public string? Status { get; set; }
}
