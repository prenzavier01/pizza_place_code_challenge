using Microsoft.AspNetCore.Mvc;
using pizza_place_service.Helpers;

namespace pizza_place_service.Controllers;

[ApiController]
[Route("api/[controller]")]
public class IngredientsController(ILogger<IngredientsController> logger, IngredientsService ingredientsService) : ControllerBase
{
  private readonly ILogger<IngredientsController> _logger = logger;
  private readonly IngredientsService _ingredientsService = ingredientsService;
  readonly Api api = new();

  [HttpGet]
  public async Task<ActionResult<PagedIngredientResponse>> GetIngredients(
      [FromQuery] string? searchName = null,
      [FromQuery] string? sortBy = "name",
      [FromQuery] string? sortDirection = "asc",
      [FromQuery] int? offset = null,
      [FromQuery] int? limit = null)
  {
    var result = await _ingredientsService.GetIngredients(
        searchName, sortBy, sortDirection, offset, limit);

    return Ok(api.FormatOk("Items fetch successful.", result.Items, result.TotalCount));
  }

  [HttpGet("{id}")]
  public async Task<ActionResult> GetIngredientById(int id)
  {
    var ingredient = await _ingredientsService.GetIngredientById(id);
    if (ingredient == null)
    {
      return NotFound(api.FormatError(404, "Ingredient not found."));
    }

    return Ok(api.FormatOk("Item fetch successful.", ingredient, 1));
  }

  [HttpPost]
  public async Task<ActionResult> CreateIngredient([FromBody] Ingredient ingredient)
  {
    var created = await _ingredientsService.CreateIngredient(ingredient);
    return Ok(api.FormatOk("Item created successfully.", created, 1));
  }

  [HttpPut("{id}")]
  public async Task<ActionResult> UpdateIngredient(int id, [FromBody] Ingredient ingredient)
  {
    var updated = await _ingredientsService.UpdateIngredient(id, ingredient);
    if (updated == null)
    {
      return NotFound(api.FormatError(404, "Ingredient not found."));
    }

    return Ok(api.FormatOk("Item updated successfully.", updated, 1));
  }

  [HttpDelete("{id}")]
  public async Task<ActionResult> SoftDeleteIngredient(int id)
  {
    var result = await _ingredientsService.SoftDeleteIngredient(id);
    if (!result)
    {
      return NotFound(api.FormatError(404, "Ingredient not found."));
    }

    return Ok(api.FormatOk("Item deleted successfully.", null, 0));
  }
}
