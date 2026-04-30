using CatalogService.Application.DTOs;
using CatalogService.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CatalogService.API.Controllers;

[ApiController]
[Route("api/admin/hotels")]
[Authorize(Roles = "Admin")]
public class AdminHotelsController : ControllerBase
{
    private readonly IHotelService _hotelService;

    public AdminHotelsController(IHotelService hotelService)
    {
        _hotelService = hotelService;
    }

    [HttpPost]
    public async Task<IActionResult> CreateHotel([FromBody] CreateHotelRequestDto request)
    {
        var createdHotel = await _hotelService.CreateHotelAsync(request);
        return Ok(createdHotel);
    }
    
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateHotel(int id, [FromBody] UpdateHotelRequestDto request)
    {
        var updatedHotel = await _hotelService.UpdateHotelAsync(id, request);
        if (updatedHotel == null) return NotFound(new { message = "Hotel not found" });
        return Ok(updatedHotel);
    }
    
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteHotel(int id)
    {
        var success = await _hotelService.DeleteHotelAsync(id);
        if (!success) return NotFound(new { message = "Hotel not found" });
        return Ok(new { message = "Hotel deleted successfully" });
    }
}
