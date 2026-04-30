using CatalogService.Application.Interfaces;
using CatalogService.Domain.Entities;
using CatalogService.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace CatalogService.Infrastructure.Repositories;

public class HotelRepository : IHotelRepository
{
    private readonly CatalogDbContext _context;

    public HotelRepository(CatalogDbContext context)
    {
        _context = context;
    }

    public async Task<List<Hotel>> GetAllAsync()
    {
        return await _context.Hotels
            .Include(x => x.RoomTypes)
            .Include(x => x.Images)
            .Include(x => x.HotelAmenities)
                .ThenInclude(ha => ha.Amenity)
            .Where(x => x.Status == "Active")
            .OrderBy(x => x.Name)
            .ToListAsync();
    }

    public async Task<List<Hotel>> GetFeaturedAsync()
    {
        return await _context.Hotels
            .Include(x => x.RoomTypes)
            .Include(x => x.Images)
            .Include(x => x.HotelAmenities)
                .ThenInclude(ha => ha.Amenity)
            .Where(x => x.Status == "Active")
            .OrderByDescending(x => x.StarRating)
            .Take(6)
            .ToListAsync();
    }

    public async Task<Hotel?> GetByIdAsync(int hotelId)
    {
        return await _context.Hotels
            .Include(x => x.RoomTypes)
            .Include(x => x.Images)
            .Include(x => x.HotelAmenities)
                .ThenInclude(ha => ha.Amenity)
            .FirstOrDefaultAsync(x => x.HotelId == hotelId);
    }

    public async Task<(List<Hotel> Items, int TotalCount)> SearchAsync(string? city, decimal? minPrice, decimal? maxPrice, int? minRating, string? sortBy, int page, int pageSize, List<int>? amenities, string? search)
    {
        var query = _context.Hotels
            .Include(x => x.RoomTypes)
            .Include(x => x.Images)
            .Include(x => x.HotelAmenities)
                .ThenInclude(ha => ha.Amenity)
            .Where(x => x.Status == "Active")
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(city))
        {
            var lowerCity = city.Trim().ToLower();
            query = query.Where(x => x.City.ToLower().Contains(lowerCity));
        }
        
        if (!string.IsNullOrWhiteSpace(search))
        {
            var searchLower = search.Trim().ToLower();
            query = query.Where(x => x.Name.ToLower().Contains(searchLower) || x.City.ToLower().Contains(searchLower));
        }

        if (minRating.HasValue)
        {
            query = query.Where(x => x.StarRating >= minRating.Value);
        }
        
        if (minPrice.HasValue)
        {
            query = query.Where(x => x.PricePerNight >= minPrice.Value);
        }
        
        if (maxPrice.HasValue)
        {
            query = query.Where(x => x.PricePerNight <= maxPrice.Value);
        }
        
        if (amenities != null && amenities.Any())
        {
            foreach (var amenityId in amenities)
            {
                query = query.Where(x => x.HotelAmenities.Any(ha => ha.AmenityId == amenityId));
            }
        }

        query = sortBy switch
        {
            "priceAsc" => query.OrderBy(x => x.PricePerNight),
            "priceDesc" => query.OrderByDescending(x => x.PricePerNight),
            "ratingDesc" => query.OrderByDescending(x => x.StarRating),
            "newest" => query.OrderByDescending(x => x.CreatedAt),
            _ => query.OrderBy(x => x.Name)
        };

        var totalCount = await query.CountAsync();
        
        var items = await query
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();
            
        return (items, totalCount);
    }

    public async Task AddAsync(Hotel hotel)
    {
        await _context.Hotels.AddAsync(hotel);
    }
    
    public Task UpdateAsync(Hotel hotel)
    {
        _context.Hotels.Update(hotel);
        return Task.CompletedTask;
    }

    public Task DeleteAsync(Hotel hotel)
    {
        _context.Hotels.Remove(hotel);
        return Task.CompletedTask;
    }

    public async Task SaveChangesAsync()
    {
        await _context.SaveChangesAsync();
    }

    public async Task<List<Destination>> GetDestinationsAsync()
    {
        return await _context.Destinations
            .OrderBy(x => x.CityName)
            .ToListAsync();
    }
    
    public async Task<List<Amenity>> GetAmenitiesAsync()
    {
        return await _context.Amenities.OrderBy(x => x.Name).ToListAsync();
    }
}
