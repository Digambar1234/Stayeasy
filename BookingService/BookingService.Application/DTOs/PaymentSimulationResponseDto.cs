namespace BookingService.Application.DTOs;

public class PaymentSimulationResponseDto
{
    public bool IsSuccess { get; set; }

    public string Status { get; set; } = string.Empty;

    public string Message { get; set; } = string.Empty;

    public string TransactionId { get; set; } = string.Empty;
}
