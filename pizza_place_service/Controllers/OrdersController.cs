using Microsoft.AspNetCore.Mvc;
using pizza_place_service.Helpers;

namespace pizza_place_service.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrdersController(ILogger<OrdersController> logger, OrdersService ordersService) : ControllerBase
{
  private readonly ILogger<OrdersController> _logger = logger;
  private readonly OrdersService _ordersService = ordersService;
  readonly Api api = new();

  [HttpGet]
  public async Task<ActionResult<PagedOrderResponse>> GetOrders(
      [FromQuery] string? date = null,
      [FromQuery] string? time = null,
      [FromQuery] string? quantity = null,
      [FromQuery] string? size = null,
      [FromQuery] string? price = null,
      [FromQuery] string? name = null,
      [FromQuery] string? category = null,
      [FromQuery] string? ingredients = null,
      [FromQuery] string? sortBy = "date",
      [FromQuery] string? sortDirection = "asc",
      [FromQuery] int? offset = null,
      [FromQuery] int? limit = null)
  {
    var result = await _ordersService.GetOrders(
        date, time, quantity, size, price,
        name, category, ingredients,
        sortBy, sortDirection, offset, limit);

    OkResponse body = api.FormatOk("Items fetch successful.", result.Items, result.TotalCount);
    return Ok(body);
  }
}
