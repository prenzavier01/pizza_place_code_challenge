namespace pizza_place_service;

public class PagedOrderResponse
{
    public List<OrderResponseDto> Items { get; set; } = new();
    public int TotalCount { get; set; }
}
