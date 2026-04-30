using CatalogService.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CatalogService.API.Controllers;

[ApiController]
[Route("api/catalog")]
public class CatalogController : ControllerBase
{
    private readonly IHotelService _hotelService;

    public CatalogController(IHotelService hotelService)
    {
        _hotelService = hotelService;
    }

    [HttpGet("hotels")]
    [AllowAnonymous]
    public async Task<IActionResult> GetHotels(
        [FromQuery] string? city, 
        [FromQuery] decimal? minPrice, 
        [FromQuery] decimal? maxPrice, 
        [FromQuery] int? minRating, 
        [FromQuery] string? sortBy, 
        [FromQuery] int page = 1, 
        [FromQuery] int pageSize = 20, 
        [FromQuery] string? amenities = null,
        [FromQuery] string? search = null)
    {
        List<int>? amenitiesList = null;
        if (!string.IsNullOrWhiteSpace(amenities))
        {
            amenitiesList = amenities.Split(',').Select(int.Parse).ToList();
        }
        
        var (items, totalCount) = await _hotelService.SearchHotelsAsync(city, minPrice, maxPrice, minRating, sortBy, page, pageSize, amenitiesList, search);
        return Ok(new { Items = items, TotalCount = totalCount, Page = page, PageSize = pageSize });
    }

    [HttpGet("hotels/{id}")]
    [AllowAnonymous]
    public async Task<IActionResult> GetHotelById(int id)
    {
        var hotel = await _hotelService.GetHotelByIdAsync(id);

        if (hotel == null)
        {
            return NotFound(new { message = "Hotel not found." });
        }

        return Ok(hotel);
    }

    [HttpGet("featured-hotels")]
    [AllowAnonymous]
    public async Task<IActionResult> GetFeaturedHotels()
    {
        var hotels = await _hotelService.GetFeaturedHotelsAsync();
        return Ok(hotels);
    }

    [HttpGet("destinations")]
    [AllowAnonymous]
    public async Task<IActionResult> GetDestinations()
    {
        var destinations = await _hotelService.GetDestinationsAsync();
        return Ok(destinations);
    }
    
    [HttpGet("amenities")]
    [AllowAnonymous]
    public async Task<IActionResult> GetAmenities()
    {
        var amenities = await _hotelService.GetAmenitiesAsync();
        return Ok(amenities);
    }
}
