using BookingService.Domain.Enums;

namespace BookingService.Domain.Entities;

public class Booking
{
    public int BookingId { get; set; }

    public int UserId { get; set; }

    public int? CartId { get; set; }

    public decimal TotalAmount { get; set; }

    public BookingStatus Status { get; set; } = BookingStatus.CheckoutInitiated;

    public DateTime BookingDate { get; set; } = DateTime.UtcNow;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public ICollection<BookingItem> BookingItems { get; set; } = new List<BookingItem>();

    public Payment? Payment { get; set; }
}
