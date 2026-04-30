namespace CatalogService.Application.DTOs;

public class HotelDto
{
    public int HotelId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public string Country { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public int StarRating { get; set; }
    
    public decimal PricePerNight { get; set; }
    public int TotalRooms { get; set; }
    public string? HotelType { get; set; }
    public string? ContactNumber { get; set; }
    public string? Email { get; set; }
    public string? CheckInTime { get; set; }
    public string? CheckOutTime { get; set; }
    public string Status { get; set; } = string.Empty;

    public bool IsActive { get; set; }
    
    public DateTime CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }

    // Primary image link for backwards compatibility
    public string ImageUrl { get; set; } = string.Empty;

    public List<AmenityDto> Amenities { get; set; } = new();
    public List<HotelImageDto> Images { get; set; } = new();
    public List<RoomTypeDto> RoomTypes { get; set; } = new();
}
