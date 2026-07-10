namespace pizza_place_service;

public class PagedIngredientResponse
{
    public List<IngredientDto> Items { get; set; } = new();
    public int TotalCount { get; set; }
}
