using AdminService.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AdminService.API.Controllers;

[ApiController]
[Route("api/admin/reports")]
[Authorize(Roles = "Admin")]
public class AdminReportsController : ControllerBase
{
    private readonly IAdminDashboardService _adminDashboardService;

    public AdminReportsController(IAdminDashboardService adminDashboardService)
    {
        _adminDashboardService = adminDashboardService;
    }

    [HttpGet("revenue")]
    public async Task<IActionResult> GetRevenueReport()
    {
        var report = await _adminDashboardService.GetRevenueReportAsync();
        return Ok(report);
    }

    [HttpGet("cancellations")]
    public async Task<IActionResult> GetCancellationReport()
    {
        var report = await _adminDashboardService.GetCancellationReportAsync();
        return Ok(report);
    }
}
