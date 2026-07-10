namespace pizza_place_service;

public class CategoryPopularityResponse
{
    public string? Category { get; set; }
    public decimal Revenue { get; set; }
    public int TotalSales { get; set; }
}
