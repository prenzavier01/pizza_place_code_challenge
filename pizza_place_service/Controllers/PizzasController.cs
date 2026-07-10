using Microsoft.AspNetCore.Mvc;
using pizza_place_service.Helpers;

namespace pizza_place_service.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PizzasController(ILogger<PizzasController> logger, PizzasService pizzasService) : ControllerBase
{
  private readonly ILogger<PizzasController> _logger = logger;
  private readonly PizzasService _pizzasService = pizzasService;
  readonly Api api = new();

  [HttpGet]
  public async Task<ActionResult<PagedPizzaResponse>> GetPizzas(
      [FromQuery] string? searchName = null,
      [FromQuery] string? searchCategory = null,
      [FromQuery] string? searchSize = null,
      [FromQuery] string? searchPrice = null,
      [FromQuery] string? searchIngredients = null,
      [FromQuery] string? sortBy = "name",
      [FromQuery] string? sortDirection = "asc",
      [FromQuery] int? offset = null,
      [FromQuery] int? limit = null)
  {
    var result = await _pizzasService.GetPizzas(
        searchName, searchCategory, searchSize, searchPrice, searchIngredients,
        sortBy, sortDirection, offset, limit);

    return Ok(api.FormatOk("Items fetch successful.", result.Items, result.TotalCount));
  }

  [HttpGet("{id}")]
  public async Task<ActionResult> GetPizzaById(string id)
  {
    var pizza = await _pizzasService.GetPizzaById(id);
    if (pizza == null)
    {
      return NotFound(api.FormatError(404, "Pizza not found."));
    }

    return Ok(api.FormatOk("Item fetch successful.", pizza, 1));
  }

  [HttpPost]
  public async Task<ActionResult> CreatePizza([FromBody] Pizza pizza)
  {
    var created = await _pizzasService.CreatePizza(pizza);
    return Ok(api.FormatOk("Item created successfully.", created, 1));
  }

  [HttpPut("{id}")]
  public async Task<ActionResult> UpdatePizza(string id, [FromBody] Pizza pizza)
  {
    var updated = await _pizzasService.UpdatePizza(id, pizza);
    if (updated == null)
    {
      return NotFound(api.FormatError(404, "Pizza not found."));
    }

    return Ok(api.FormatOk("Item updated successfully.", updated, 1));
  }

  [HttpDelete("{id}")]
  public async Task<ActionResult> SoftDeletePizza(string id)
  {
    var result = await _pizzasService.SoftDeletePizza(id);
    if (!result)
    {
      return NotFound(api.FormatError(404, "Pizza not found."));
    }

    return Ok(api.FormatOk("Item deleted successfully.", null, 0));
  }
}
