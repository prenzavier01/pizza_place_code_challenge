namespace pizza_place_service;

public class PagedPizzaResponse
{
    public List<PizzaDto> Items { get; set; } = new();
    public int TotalCount { get; set; }
}
