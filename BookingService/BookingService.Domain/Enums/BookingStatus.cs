namespace BookingService.Domain.Enums;

public enum BookingStatus
{
    DraftCart = 1,
    CheckoutInitiated = 2,
    PaymentPending = 3,
    Confirmed = 4,
    PaymentFailed = 5,
    Cancelled = 6,
    RefundRequested = 7,
    Refunded = 8,
    CheckedIn = 9,
    CheckedOut = 10,
    Completed = 11
}
