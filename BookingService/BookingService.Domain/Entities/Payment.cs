using BookingService.Domain.Enums;

namespace BookingService.Domain.Entities;

public class Payment
{
    public int PaymentId { get; set; }

    public int BookingId { get; set; }

    public string Method { get; set; } = string.Empty;

    public decimal Amount { get; set; }

    public PaymentStatus Status { get; set; } = PaymentStatus.Pending;

    public string TransactionId { get; set; } = string.Empty;

    public DateTime? PaidAt { get; set; }

    public Booking? Booking { get; set; }
}
