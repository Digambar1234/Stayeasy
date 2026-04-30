namespace AdminService.Application.DTOs;

public class AdminBookingDto
{
    public int AdminBookingId { get; set; }

    public int OriginalBookingId { get; set; }

    public int UserId { get; set; }

    public string GuestName { get; set; } = string.Empty;

    public string GuestEmail { get; set; } = string.Empty;

    public string HotelName { get; set; } = string.Empty;

    public string RoomTypeName { get; set; } = string.Empty;

    public DateTime CheckInDate { get; set; }

    public DateTime CheckOutDate { get; set; }

    public decimal TotalAmount { get; set; }

    public string PaymentMethod { get; set; } = string.Empty;

    public string TransactionId { get; set; } = string.Empty;

    public string Status { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; }
}
