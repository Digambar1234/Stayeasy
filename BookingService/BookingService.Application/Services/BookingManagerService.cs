using BookingService.Application.DTOs;
using BookingService.Application.Interfaces;
using BookingService.Domain.Entities;
using BookingService.Domain.Enums;

namespace BookingService.Application.Services;

public class BookingManagerService : IBookingService
{
    private readonly IBookingRepository _bookingRepository;

    public BookingManagerService(IBookingRepository bookingRepository)
    {
        _bookingRepository = bookingRepository;
    }

    public async Task<CartDto> GetCartAsync(int userId)
    {
        var cart = await _bookingRepository.GetCartByUserIdAsync(userId);

        if (cart == null)
        {
            cart = await _bookingRepository.CreateCartAsync(new Cart
            {
                UserId = userId,
                Status = BookingStatus.DraftCart,
                CreatedAt = DateTime.UtcNow
            });
        }

        return MapCart(cart);
    }

    public async Task<CartDto> AddToCartAsync(int userId, AddToCartRequestDto request)
    {
        var cart = await _bookingRepository.GetCartByUserIdAsync(userId);

        if (cart == null)
        {
            cart = await _bookingRepository.CreateCartAsync(new Cart
            {
                UserId = userId,
                Status = BookingStatus.DraftCart,
                CreatedAt = DateTime.UtcNow
            });
        }

        var cartItem = new CartItem
        {
            CartId = cart.CartId,
            HotelId = request.HotelId,
            RoomTypeId = request.RoomTypeId,
            HotelName = request.HotelName.Trim(),
            RoomTypeName = request.RoomTypeName.Trim(),
            CheckInDate = request.CheckInDate,
            CheckOutDate = request.CheckOutDate,
            Guests = request.Guests,
            PriceSnapshot = request.PriceSnapshot
        };

        await _bookingRepository.AddCartItemAsync(cartItem);

        cart = await _bookingRepository.GetCartByUserIdAsync(userId);
        return MapCart(cart!);
    }

    public async Task<bool> RemoveCartItemAsync(int userId, int cartItemId)
    {
        var cart = await _bookingRepository.GetCartByUserIdAsync(userId);

        if (cart == null)
        {
            return false;
        }

        var item = await _bookingRepository.GetCartItemByIdAsync(cartItemId);

        if (item == null || item.CartId != cart.CartId)
        {
            return false;
        }

        await _bookingRepository.RemoveCartItemAsync(item);
        return true;
    }

    public async Task<CheckoutResponseDto> CheckoutAsync(int userId)
    {
        var cart = await _bookingRepository.GetCartByUserIdAsync(userId);

        if (cart == null || !cart.CartItems.Any())
        {
            return new CheckoutResponseDto
            {
                IsSuccess = false,
                Message = "Cart is empty."
            };
        }

        var bookingItems = cart.CartItems.Select(item =>
        {
            var nights = (item.CheckOutDate.Date - item.CheckInDate.Date).Days;
            var subtotal = item.PriceSnapshot * nights;

            return new BookingItem
            {
                HotelId = item.HotelId,
                RoomTypeId = item.RoomTypeId,
                HotelName = item.HotelName,
                RoomTypeName = item.RoomTypeName,
                CheckInDate = item.CheckInDate,
                CheckOutDate = item.CheckOutDate,
                Nights = nights,
                PricePerNight = item.PriceSnapshot,
                Subtotal = subtotal
            };
        }).ToList();

        var totalAmount = bookingItems.Sum(x => x.Subtotal);

        var booking = new Booking
        {
            UserId = userId,
            CartId = cart.CartId,
            TotalAmount = totalAmount,
            Status = BookingStatus.PaymentPending,
            BookingDate = DateTime.UtcNow,
            CreatedAt = DateTime.UtcNow,
            BookingItems = bookingItems
        };

        booking = await _bookingRepository.CreateBookingAsync(booking);

        return new CheckoutResponseDto
        {
            IsSuccess = true,
            Message = "Checkout initiated successfully.",
            BookingId = booking.BookingId,
            TotalAmount = booking.TotalAmount,
            Status = booking.Status.ToString()
        };
    }

    public async Task<PaymentSimulationResponseDto> SimulatePaymentAsync(int userId, PaymentSimulationRequestDto request)
    {
        var booking = await _bookingRepository.GetBookingByIdAsync(request.BookingId);

        if (booking == null || booking.UserId != userId)
        {
            return new PaymentSimulationResponseDto
            {
                IsSuccess = false,
                Status = "NotFound",
                Message = "Booking not found."
            };
        }

        var existingPayment = await _bookingRepository.GetPaymentByBookingIdAsync(request.BookingId);
        if (existingPayment != null)
        {
            return new PaymentSimulationResponseDto
            {
                IsSuccess = false,
                Status = "AlreadyProcessed",
                Message = "Payment already processed for this booking.",
                TransactionId = existingPayment.TransactionId
            };
        }

        var payment = new Payment
        {
            BookingId = booking.BookingId,
            Method = request.Method.Trim(),
            Amount = booking.TotalAmount,
            Status = request.SimulateSuccess ? PaymentStatus.Success : PaymentStatus.Failed,
            TransactionId = $"TXN-{Guid.NewGuid().ToString("N")[..10].ToUpper()}",
            PaidAt = request.SimulateSuccess ? DateTime.UtcNow : null
        };

        await _bookingRepository.AddPaymentAsync(payment);

        booking.Status = request.SimulateSuccess ? BookingStatus.Confirmed : BookingStatus.PaymentFailed;
        await _bookingRepository.UpdateBookingAsync(booking);

        return new PaymentSimulationResponseDto
        {
            IsSuccess = request.SimulateSuccess,
            Status = payment.Status.ToString(),
            Message = request.SimulateSuccess ? "Payment successful." : "Payment failed.",
            TransactionId = payment.TransactionId
        };
    }

    private static CartDto MapCart(Cart cart)
    {
        var items = cart.CartItems.Select(item =>
        {
            var nights = (item.CheckOutDate.Date - item.CheckInDate.Date).Days;
            var subtotal = item.PriceSnapshot * nights;

            return new CartItemDto
            {
                CartItemId = item.CartItemId,
                HotelId = item.HotelId,
                RoomTypeId = item.RoomTypeId,
                HotelName = item.HotelName,
                RoomTypeName = item.RoomTypeName,
                CheckInDate = item.CheckInDate,
                CheckOutDate = item.CheckOutDate,
                Guests = item.Guests,
                PriceSnapshot = item.PriceSnapshot,
                Nights = nights,
                Subtotal = subtotal
            };
        }).ToList();

        return new CartDto
        {
            CartId = cart.CartId,
            UserId = cart.UserId,
            Status = cart.Status.ToString(),
            Items = items,
            TotalAmount = items.Sum(x => x.Subtotal)
        };
    }
}
