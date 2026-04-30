using CatalogService.Domain.Entities;

namespace CatalogService.Application.Interfaces;

public interface IHotelRepository
{
    Task<List<Hotel>> GetAllAsync();

    Task<List<Hotel>> GetFeaturedAsync();

    Task<Hotel?> GetByIdAsync(int hotelId);

    Task<(List<Hotel> Items, int TotalCount)> SearchAsync(string? city, decimal? minPrice, decimal? maxPrice, int? minRating, string? sortBy, int page, int pageSize, List<int>? amenities, string? search);

    Task AddAsync(Hotel hotel);
    
    Task UpdateAsync(Hotel hotel);

    Task DeleteAsync(Hotel hotel);

    Task SaveChangesAsync();

    Task<List<Destination>> GetDestinationsAsync();
    
    Task<List<Amenity>> GetAmenitiesAsync();
}
