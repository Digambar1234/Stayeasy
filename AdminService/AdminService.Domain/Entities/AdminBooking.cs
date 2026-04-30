using AdminService.Domain.Enums;

namespace AdminService.Domain.Entities;

public class AdminBooking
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

    public AdminBookingStatus Status { get; set; } = AdminBookingStatus.PaymentPending;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
