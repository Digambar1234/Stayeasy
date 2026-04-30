namespace AdminService.Application.DTOs;

public class DashboardSummaryDto
{
    public int TotalBookings { get; set; }

    public int ActiveBookings { get; set; }

    public decimal RevenueToday { get; set; }

    public decimal CancellationRate { get; set; }
}
