namespace BookingService.Application.DTOs;

public class AddToCartRequestDto
{
    public int HotelId { get; set; }

    public int RoomTypeId { get; set; }

    public string HotelName { get; set; } = string.Empty;

    public string RoomTypeName { get; set; } = string.Empty;

    public DateTime CheckInDate { get; set; }

    public DateTime CheckOutDate { get; set; }

    public int Guests { get; set; }

    public decimal PriceSnapshot { get; set; }
}
