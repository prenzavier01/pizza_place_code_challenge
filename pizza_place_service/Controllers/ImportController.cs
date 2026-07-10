using Microsoft.AspNetCore.Mvc;

namespace pizza_place_service.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ImportController(ILogger<ImportController> logger, ImportService importService) : ControllerBase
{
    private readonly ILogger<ImportController> _logger = logger;
    private readonly ImportService _importService = importService;

    [HttpPost("orders")]
    public async Task<ActionResult<ImportResult>> ImportOrders([FromForm] IFormFile file)
    {
        if (file == null || file.Length == 0)
            return BadRequest("No file uploaded.");

        var result = await _importService.ImportOrdersAsync(file);
        if (!result.Success)
            return BadRequest(result.ErrorMessage);

        return Ok(result);
    }

    [HttpPost("order-details")]
    public async Task<ActionResult<ImportResult>> ImportOrderDetails([FromForm] IFormFile file)
    {
        if (file == null || file.Length == 0)
            return BadRequest("No file uploaded.");

        var result = await _importService.ImportOrderDetailsAsync(file);
        if (!result.Success)
            return BadRequest(result.ErrorMessage);

        return Ok(result);
    }

    [HttpPost("pizzas")]
    public async Task<ActionResult<ImportResult>> ImportPizzas([FromForm] IFormFile file)
    {
        if (file == null || file.Length == 0)
            return BadRequest("No file uploaded.");

        var result = await _importService.ImportPizzasAsync(file);
        if (!result.Success)
            return BadRequest(result.ErrorMessage);

        return Ok(result);
    }

    [HttpPost("pizza-types")]
    public async Task<ActionResult<ImportResult>> ImportPizzaTypes([FromForm] IFormFile file)
    {
        if (file == null || file.Length == 0)
            return BadRequest("No file uploaded.");

        var result = await _importService.ImportPizzaTypesAsync(file);
        if (!result.Success)
            return BadRequest(result.ErrorMessage);

        return Ok(result);
    }
}
