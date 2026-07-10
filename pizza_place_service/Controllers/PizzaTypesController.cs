using Microsoft.AspNetCore.Mvc;
using pizza_place_service.Helpers;

namespace pizza_place_service.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PizzaTypesController(ILogger<PizzaTypesController> logger, PizzaTypesService pizzaTypesService) : ControllerBase
{
  private readonly ILogger<PizzaTypesController> _logger = logger;
  private readonly PizzaTypesService _pizzaTypesService = pizzaTypesService;
  readonly Api api = new();

  [HttpGet]
  public async Task<ActionResult<PagedPizzaTypeResponse>> GetPizzaTypes(
      [FromQuery] string? searchName = null,
      [FromQuery] string? searchCategory = null,
      [FromQuery] string? searchIngredients = null,
      [FromQuery] string? sortBy = "name",
      [FromQuery] string? sortDirection = "asc",
      [FromQuery] int? offset = null,
      [FromQuery] int? limit = null)
  {
    var result = await _pizzaTypesService.GetPizzaTypes(
        searchName, searchCategory, searchIngredients,
        sortBy, sortDirection, offset, limit);

    return Ok(api.FormatOk("Items fetch successful.", result.Items, result.TotalCount));
  }

  [HttpGet("{id}")]
  public async Task<ActionResult> GetPizzaTypeById(string id)
  {
    var pizzaType = await _pizzaTypesService.GetPizzaTypeById(id);
    if (pizzaType == null)
    {
      return NotFound(api.FormatError(404, "Pizza type not found."));
    }

    return Ok(api.FormatOk("Item fetch successful.", pizzaType, 1));
  }

  [HttpPost]
  public async Task<ActionResult> CreatePizzaType([FromBody] PizzaType pizzaType)
  {
    var created = await _pizzaTypesService.CreatePizzaType(pizzaType);
    return Ok(api.FormatOk("Item created successfully.", created, 1));
  }

  [HttpPut("{id}")]
  public async Task<ActionResult> UpdatePizzaType(string id, [FromBody] PizzaType pizzaType)
  {
    var updated = await _pizzaTypesService.UpdatePizzaType(id, pizzaType);
    if (updated == null)
    {
      return NotFound(api.FormatError(404, "Pizza type not found."));
    }

    return Ok(api.FormatOk("Item updated successfully.", updated, 1));
  }

  [HttpDelete("{id}")]
  public async Task<ActionResult> SoftDeletePizzaType(string id)
  {
    var result = await _pizzaTypesService.SoftDeletePizzaType(id);
    if (!result)
    {
      return NotFound(api.FormatError(404, "Pizza type not found."));
    }

    return Ok(api.FormatOk("Item deleted successfully.", null, 0));
  }
}
