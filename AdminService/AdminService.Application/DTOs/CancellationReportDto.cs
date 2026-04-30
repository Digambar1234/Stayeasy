namespace AdminService.Application.DTOs;

public class CancellationReportDto
{
    public string HotelName { get; set; } = string.Empty;

    public int CancelledBookings { get; set; }
}
