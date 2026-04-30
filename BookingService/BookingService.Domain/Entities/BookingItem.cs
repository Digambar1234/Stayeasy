namespace BookingService.Domain.Entities;

public class BookingItem
{
    public int BookingItemId { get; set; }

    public int BookingId { get; set; }

    public int HotelId { get; set; }

    public int RoomTypeId { get; set; }

    public string HotelName { get; set; } = string.Empty;

    public string RoomTypeName { get; set; } = string.Empty;

    public DateTime CheckInDate { get; set; }

    public DateTime CheckOutDate { get; set; }

    public int Nights { get; set; }

    public decimal PricePerNight { get; set; }

    public decimal Subtotal { get; set; }

    public Booking? Booking { get; set; }
}
