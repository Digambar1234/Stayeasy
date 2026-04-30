using CatalogService.Application.DTOs;

namespace CatalogService.Application.Interfaces;

public interface IHotelService
{
    Task<List<HotelDto>> GetAllHotelsAsync();

    Task<(List<HotelDto> Items, int TotalCount)> SearchHotelsAsync(string? city, decimal? minPrice, decimal? maxPrice, int? minRating, string? sortBy, int page, int pageSize, List<int>? amenities, string? search);

    Task<HotelDto?> GetHotelByIdAsync(int hotelId);

    Task<List<HotelDto>> GetFeaturedHotelsAsync();

    Task<List<DestinationDto>> GetDestinationsAsync();
    
    Task<List<AmenityDto>> GetAmenitiesAsync();

    Task<HotelDto> CreateHotelAsync(CreateHotelRequestDto request);
    
    Task<HotelDto?> UpdateHotelAsync(int hotelId, UpdateHotelRequestDto request);
    
    Task<bool> DeleteHotelAsync(int hotelId);
}
