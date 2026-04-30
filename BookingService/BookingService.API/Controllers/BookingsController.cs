using System.Security.Claims;
using BookingService.Application.DTOs;
using BookingService.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BookingService.API.Controllers;

[ApiController]
[Route("api/bookings")]
[Authorize]
public class BookingsController : ControllerBase
{
    private readonly IBookingService _bookingService;

    public BookingsController(IBookingService bookingService)
    {
        _bookingService = bookingService;
    }

    [HttpGet("cart")]
    public async Task<IActionResult> GetCart()
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized(new { message = "Invalid token." });

        var cart = await _bookingService.GetCartAsync(userId.Value);
        return Ok(cart);
    }

    [HttpPost("cart/add")]
    public async Task<IActionResult> AddToCart([FromBody] AddToCartRequestDto request)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized(new { message = "Invalid token." });

        var cart = await _bookingService.AddToCartAsync(userId.Value, request);
        return Ok(cart);
    }

    [HttpDelete("cart/{itemId}")]
    public async Task<IActionResult> RemoveCartItem(int itemId)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized(new { message = "Invalid token." });

        var removed = await _bookingService.RemoveCartItemAsync(userId.Value, itemId);

        if (!removed)
        {
            return NotFound(new { message = "Cart item not found." });
        }

        return Ok(new { message = "Cart item removed successfully." });
    }

    [HttpPost("checkout")]
    public async Task<IActionResult> Checkout()
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized(new { message = "Invalid token." });

        var response = await _bookingService.CheckoutAsync(userId.Value);

        if (!response.IsSuccess)
        {
            return BadRequest(response);
        }

        return Ok(response);
    }

    [HttpPost("payment/simulate")]
    public async Task<IActionResult> SimulatePayment([FromBody] PaymentSimulationRequestDto request)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized(new { message = "Invalid token." });

        var response = await _bookingService.SimulatePaymentAsync(userId.Value, request);

        if (!response.IsSuccess && response.Status == "NotFound")
        {
            return NotFound(response);
        }

        if (!response.IsSuccess && response.Status == "AlreadyProcessed")
        {
            return BadRequest(response);
        }

        if (!response.IsSuccess)
        {
            return BadRequest(response);
        }

        return Ok(response);
    }

    private int? GetUserId()
    {
        var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

        if (string.IsNullOrWhiteSpace(userIdClaim) || !int.TryParse(userIdClaim, out var userId))
        {
            return null;
        }

        return userId;
    }
}
