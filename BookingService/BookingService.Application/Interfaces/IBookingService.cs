using BookingService.Application.DTOs;

namespace BookingService.Application.Interfaces;

public interface IBookingService
{
    Task<CartDto> GetCartAsync(int userId);

    Task<CartDto> AddToCartAsync(int userId, AddToCartRequestDto request);

    Task<bool> RemoveCartItemAsync(int userId, int cartItemId);

    Task<CheckoutResponseDto> CheckoutAsync(int userId);

    Task<PaymentSimulationResponseDto> SimulatePaymentAsync(int userId, PaymentSimulationRequestDto request);
}
