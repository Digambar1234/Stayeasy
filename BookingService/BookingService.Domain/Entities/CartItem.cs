namespace BookingService.Domain.Entities;

public class CartItem
{
    public int CartItemId { get; set; }

    public int CartId { get; set; }

    public int HotelId { get; set; }

    public int RoomTypeId { get; set; }

    public string HotelName { get; set; } = string.Empty;

    public string RoomTypeName { get; set; } = string.Empty;

    public DateTime CheckInDate { get; set; }

    public DateTime CheckOutDate { get; set; }

    public int Guests { get; set; }

    public decimal PriceSnapshot { get; set; }

    public Cart? Cart { get; set; }
}
