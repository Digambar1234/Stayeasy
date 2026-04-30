namespace BookingService.Application.DTOs;

public class PaymentSimulationRequestDto
{
    public int BookingId { get; set; }

    public string Method { get; set; } = string.Empty;

    public bool SimulateSuccess { get; set; }
}
