namespace pizza_place_service;

public class DashboardCountResponse
{
    public decimal TotalRevenueCount { get; set; }
    public int TotalOrdersCount { get; set; }
    public decimal TotalAOVCount { get; set; }
    public int TotalPizzaSoldCount { get; set; }
}