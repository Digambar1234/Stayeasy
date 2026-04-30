namespace BookingService.Application.DTOs;

public class CartDto
{
    public int CartId { get; set; }

    public int UserId { get; set; }

    public string Status { get; set; } = string.Empty;

    public List<CartItemDto> Items { get; set; } = new();

    public decimal TotalAmount { get; set; }
}
