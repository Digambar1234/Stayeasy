using BookingService.Domain.Entities;

namespace BookingService.Application.Interfaces;

public interface IBookingRepository
{
    Task<Cart?> GetCartByUserIdAsync(int userId);

    Task<Cart> CreateCartAsync(Cart cart);

    Task AddCartItemAsync(CartItem item);

    Task RemoveCartItemAsync(CartItem item);

    Task<CartItem?> GetCartItemByIdAsync(int cartItemId);

    Task SaveChangesAsync();

    Task<Booking> CreateBookingAsync(Booking booking);

    Task<Booking?> GetBookingByIdAsync(int bookingId);

    Task UpdateBookingAsync(Booking booking);

    Task AddPaymentAsync(Payment payment);

    Task<Payment?> GetPaymentByBookingIdAsync(int bookingId);
}
