using AdminService.Application.DTOs;
using AdminService.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AdminService.API.Controllers;

[ApiController]
[Route("api/admin/bookings")]
[Authorize(Roles = "Admin")]
public class AdminBookingsController : ControllerBase
{
    private readonly IAdminDashboardService _adminDashboardService;

    public AdminBookingsController(IAdminDashboardService adminDashboardService)
    {
        _adminDashboardService = adminDashboardService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAllBookings()
    {
        var bookings = await _adminDashboardService.GetAllBookingsAsync();
        return Ok(bookings);
    }

    [HttpGet("recent")]
    public async Task<IActionResult> GetRecentBookings()
    {
        var bookings = await _adminDashboardService.GetRecentBookingsAsync();
        return Ok(bookings);
    }

    [HttpPut("{id}/status")]
    public async Task<IActionResult> UpdateBookingStatus(int id, [FromBody] UpdateBookingStatusRequestDto request)
    {
        var updated = await _adminDashboardService.UpdateBookingStatusAsync(id, request.Status);

        if (!updated)
        {
            return BadRequest(new { message = "Invalid booking id or status." });
        }

        return Ok(new { message = "Booking status updated successfully." });
    }
}
