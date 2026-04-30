namespace CatalogService.Domain.Entities;

public class RoomType
{
    public int RoomTypeId { get; set; }

    public int HotelId { get; set; }

    public string Name { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public int MaxGuests { get; set; }

    public decimal PricePerNight { get; set; }

    public int TotalRooms { get; set; }

    public bool IsActive { get; set; } = true;

    public Hotel? Hotel { get; set; }
}
