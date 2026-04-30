namespace AdminService.Domain.Enums;

public enum AdminBookingStatus
{
    PaymentPending = 1,
    Confirmed = 2,
    PaymentFailed = 3,
    Cancelled = 4,
    RefundRequested = 5,
    Refunded = 6,
    CheckedIn = 7,
    CheckedOut = 8,
    Completed = 9
}
