using BookingService.Domain.Enums;

namespace BookingService.Domain.Entities;

public class Cart
{
    public int CartId { get; set; }

    public int UserId { get; set; }

    public BookingStatus Status { get; set; } = BookingStatus.DraftCart;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public ICollection<CartItem> CartItems { get; set; } = new List<CartItem>();
}
