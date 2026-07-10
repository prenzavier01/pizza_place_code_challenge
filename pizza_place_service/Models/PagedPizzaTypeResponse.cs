namespace pizza_place_service;

public class PagedPizzaTypeResponse
{
    public List<PizzaTypeDto> Items { get; set; } = new();
    public int TotalCount { get; set; }
}
