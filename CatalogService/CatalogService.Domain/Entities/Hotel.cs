namespace CatalogService.Domain.Entities;

public class Hotel
{
    public int HotelId { get; set; }

    public string Name { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public string City { get; set; } = string.Empty;

    public string Country { get; set; } = string.Empty;

    public string Address { get; set; } = string.Empty;

    public int StarRating { get; set; }

    public bool IsActive { get; set; } = true;

    public decimal PricePerNight { get; set; }

    public int TotalRooms { get; set; }

    public string? HotelType { get; set; }
    
    public string? ContactNumber { get; set; }
    
    public string? Email { get; set; }
    
    public string? CheckInTime { get; set; }
    
    public string? CheckOutTime { get; set; }
    
    public string Status { get; set; } = "Active";

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime? UpdatedAt { get; set; }

    // Keep ImageUrl for backwards compatibility or as main image reference
    public string ImageUrl { get; set; } = string.Empty;

    public ICollection<RoomType> RoomTypes { get; set; } = new List<RoomType>();
    
    public ICollection<HotelImage> Images { get; set; } = new List<HotelImage>();
    
    public ICollection<HotelAmenity> HotelAmenities { get; set; } = new List<HotelAmenity>();
}
