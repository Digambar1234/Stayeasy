namespace CatalogService.Application.DTOs;

public class UpdateHotelRequestDto
{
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
    public string Status { get; set; } = "Active";

    public List<int> AmenityIds { get; set; } = new();
    public List<string> ImageUrls { get; set; } = new();
    public string? PrimaryImageUrl { get; set; }
}
