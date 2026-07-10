using Microsoft.AspNetCore.Mvc;
using pizza_place_service.Helpers;

namespace pizza_place_service.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DashboardController(ILogger<DashboardController> logger, DashboardService dashboardService) : ControllerBase
{
    private readonly ILogger<DashboardController> _logger = logger;
    private readonly DashboardService _dashboardService = dashboardService;
    readonly Api api = new();

    [HttpGet("counts")]
    public async Task<ActionResult> GetKPI()
    {
        var result = await _dashboardService.GetKPI();
        var body = api.FormatOk("Items fetch successful.", result, 4);
        return Ok(body);
    }

    [HttpGet("sales-trends")]
    public async Task<ActionResult> GetSalesTrends(
      [FromQuery] string date
    )
    {
        var result = await _dashboardService.GetSalesTrendsAsync(date);
        var body = api.FormatOk("Sales trends fetch successful.", result, result.Count);
        return Ok(body);
    }

    [HttpGet("busiest-hours")]
    public async Task<ActionResult> GetBusiestHours()
    {
        var result = await _dashboardService.GetBusiestHoursAsync();
        var body = api.FormatOk("Busiest hours fetch successful.", result, result.Count);
        return Ok(body);
    }

    [HttpGet("category-popularity")]
    public async Task<ActionResult> GetCategoryPopularity()
    {
        var result = await _dashboardService.GetCategoryPopularityAsync();
        var body = api.FormatOk("Category popularity fetch successful.", result, result.Count);
        return Ok(body);
    }

    [HttpGet("size-distribution")]
    public async Task<ActionResult> GetSizeDistribution()
    {
        var result = await _dashboardService.GetSizeDistributionAsync();
        var body = api.FormatOk("Size distribution fetch successful.", result, result.Count);
        return Ok(body);
    }

    [HttpGet("top-bottom-performers")]
    public async Task<ActionResult> GetTopBottomPerformers()
    {
        var (top, bottom) = await _dashboardService.GetTopBottomPerformersAsync();
        var response = new
        {
            TopPerformers = top,
            BottomPerformers = bottom
        };
        var body = api.FormatOk("Top/Bottom performers fetch successful.", response, top.Count + bottom.Count);
        return Ok(body);
    }
}
