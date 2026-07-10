namespace pizza_place_service;

public class SalesTrendResponse
{
    public DateOnly Date { get; set; }
    public decimal Revenue { get; set; }
    public int Orders { get; set; }
}
