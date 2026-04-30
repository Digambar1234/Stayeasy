namespace AdminService.Application.DTOs;

public class RevenueReportDto
{
    public string HotelName { get; set; } = string.Empty;

    public int TotalBookings { get; set; }

    public decimal Revenue { get; set; }
}
