using CatalogService.Application.DTOs;
using CatalogService.Application.Interfaces;
using CatalogService.Domain.Entities;

namespace CatalogService.Application.Services;

public class HotelService : IHotelService
{
    private readonly IHotelRepository _hotelRepository;

    public HotelService(IHotelRepository hotelRepository)
    {
        _hotelRepository = hotelRepository;
    }

    public async Task<List<HotelDto>> GetAllHotelsAsync()
    {
        var hotels = await _hotelRepository.GetAllAsync();
        return hotels.Select(MapHotel).ToList();
    }

    public async Task<(List<HotelDto> Items, int TotalCount)> SearchHotelsAsync(string? city, decimal? minPrice, decimal? maxPrice, int? minRating, string? sortBy, int page, int pageSize, List<int>? amenities, string? search)
    {
        var result = await _hotelRepository.SearchAsync(city, minPrice, maxPrice, minRating, sortBy, page, pageSize, amenities, search);
        var dtos = result.Items.Select(MapHotel).ToList();
        return (dtos, result.TotalCount);
    }

    public async Task<HotelDto?> GetHotelByIdAsync(int hotelId)
    {
        var hotel = await _hotelRepository.GetByIdAsync(hotelId);
        return hotel == null ? null : MapHotel(hotel);
    }

    public async Task<List<HotelDto>> GetFeaturedHotelsAsync()
    {
        var hotels = await _hotelRepository.GetFeaturedAsync();
        return hotels.Select(MapHotel).ToList();
    }

    public async Task<List<DestinationDto>> GetDestinationsAsync()
    {
        var destinations = await _hotelRepository.GetDestinationsAsync();
        return destinations.Select(x => new DestinationDto
        {
            DestinationId = x.DestinationId,
            CityName = x.CityName,
            Country = x.Country,
            ImageUrl = x.ImageUrl,
            FeaturedFlag = x.FeaturedFlag
        }).ToList();
    }

    public async Task<List<AmenityDto>> GetAmenitiesAsync()
    {
        var amenities = await _hotelRepository.GetAmenitiesAsync();
        return amenities.Select(x => new AmenityDto { Id = x.Id, Name = x.Name }).ToList();
    }

    public async Task<HotelDto> CreateHotelAsync(CreateHotelRequestDto request)
    {
        var hotel = new Hotel
        {
            Name = request.Name.Trim(),
            Description = request.Description.Trim(),
            City = request.City.Trim(),
            Country = request.Country.Trim(),
            Address = request.Address.Trim(),
            StarRating = request.StarRating,
            PricePerNight = request.PricePerNight,
            TotalRooms = request.TotalRooms,
            HotelType = request.HotelType?.Trim(),
            ContactNumber = request.ContactNumber?.Trim(),
            Email = request.Email?.Trim(),
            CheckInTime = request.CheckInTime?.Trim(),
            CheckOutTime = request.CheckOutTime?.Trim(),
            Status = request.Status,
            IsActive = request.Status == "Active",
            CreatedAt = DateTime.UtcNow,
            ImageUrl = request.PrimaryImageUrl ?? (request.ImageUrls.FirstOrDefault() ?? string.Empty)
        };

        foreach (var amenityId in request.AmenityIds)
        {
            hotel.HotelAmenities.Add(new HotelAmenity { AmenityId = amenityId });
        }

        bool hasPrimary = false;
        foreach (var url in request.ImageUrls)
        {
            var isPrimary = url == request.PrimaryImageUrl;
            if (isPrimary) hasPrimary = true;
            hotel.Images.Add(new HotelImage { ImageUrl = url, IsPrimary = isPrimary });
        }
        
        if (!hasPrimary && hotel.Images.Any())
        {
            hotel.Images.First().IsPrimary = true;
            hotel.ImageUrl = hotel.Images.First().ImageUrl;
        }

        await _hotelRepository.AddAsync(hotel);
        await _hotelRepository.SaveChangesAsync();

        return MapHotel(hotel);
    }

    public async Task<HotelDto?> UpdateHotelAsync(int hotelId, UpdateHotelRequestDto request)
    {
        var hotel = await _hotelRepository.GetByIdAsync(hotelId);
        if (hotel == null) return null;

        hotel.Name = request.Name.Trim();
        hotel.Description = request.Description.Trim();
        hotel.City = request.City.Trim();
        hotel.Country = request.Country.Trim();
        hotel.Address = request.Address.Trim();
        hotel.StarRating = request.StarRating;
        hotel.PricePerNight = request.PricePerNight;
        hotel.TotalRooms = request.TotalRooms;
        hotel.HotelType = request.HotelType?.Trim();
        hotel.ContactNumber = request.ContactNumber?.Trim();
        hotel.Email = request.Email?.Trim();
        hotel.CheckInTime = request.CheckInTime?.Trim();
        hotel.CheckOutTime = request.CheckOutTime?.Trim();
        hotel.Status = request.Status;
        hotel.IsActive = request.Status == "Active";
        hotel.UpdatedAt = DateTime.UtcNow;
        hotel.ImageUrl = request.PrimaryImageUrl ?? (request.ImageUrls.FirstOrDefault() ?? string.Empty);

        hotel.HotelAmenities.Clear();
        foreach (var amenityId in request.AmenityIds)
        {
            hotel.HotelAmenities.Add(new HotelAmenity { AmenityId = amenityId });
        }

        hotel.Images.Clear();
        bool hasPrimary = false;
        foreach (var url in request.ImageUrls)
        {
            var isPrimary = url == request.PrimaryImageUrl;
            if (isPrimary) hasPrimary = true;
            hotel.Images.Add(new HotelImage { ImageUrl = url, IsPrimary = isPrimary });
        }
        
        if (!hasPrimary && hotel.Images.Any())
        {
            hotel.Images.First().IsPrimary = true;
            hotel.ImageUrl = hotel.Images.First().ImageUrl;
        }

        await _hotelRepository.UpdateAsync(hotel);
        await _hotelRepository.SaveChangesAsync();

        return MapHotel(hotel);
    }

    public async Task<bool> DeleteHotelAsync(int hotelId)
    {
        var hotel = await _hotelRepository.GetByIdAsync(hotelId);
        if (hotel == null) return false;

        await _hotelRepository.DeleteAsync(hotel);
        await _hotelRepository.SaveChangesAsync();
        return true;
    }

    private static HotelDto MapHotel(Hotel hotel)
    {
        return new HotelDto
        {
            HotelId = hotel.HotelId,
            Name = hotel.Name,
            Description = hotel.Description,
            ImageUrl = hotel.ImageUrl,
            City = hotel.City,
            Country = hotel.Country,
            Address = hotel.Address,
            StarRating = hotel.StarRating,
            PricePerNight = hotel.PricePerNight,
            TotalRooms = hotel.TotalRooms,
            HotelType = hotel.HotelType,
            ContactNumber = hotel.ContactNumber,
            Email = hotel.Email,
            CheckInTime = hotel.CheckInTime,
            CheckOutTime = hotel.CheckOutTime,
            Status = hotel.Status,
            IsActive = hotel.IsActive,
            CreatedAt = hotel.CreatedAt,
            UpdatedAt = hotel.UpdatedAt,
            Amenities = hotel.HotelAmenities.Select(ha => new AmenityDto
            {
                Id = ha.Amenity!.Id,
                Name = ha.Amenity.Name
            }).ToList(),
            Images = hotel.Images.Select(img => new HotelImageDto
            {
                Id = img.Id,
                ImageUrl = img.ImageUrl,
                IsPrimary = img.IsPrimary
            }).ToList(),
            RoomTypes = hotel.RoomTypes.Select(room => new RoomTypeDto
            {
                RoomTypeId = room.RoomTypeId,
                HotelId = room.HotelId,
                Name = room.Name,
                Description = room.Description,
                MaxGuests = room.MaxGuests,
                PricePerNight = room.PricePerNight,
                TotalRooms = room.TotalRooms,
                IsActive = room.IsActive
            }).ToList()
        };
    }
}
