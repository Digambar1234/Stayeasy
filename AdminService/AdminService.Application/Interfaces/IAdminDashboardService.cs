using AdminService.Application.DTOs;

namespace AdminService.Application.Interfaces;

public interface IAdminDashboardService
{
    Task<DashboardSummaryDto> GetDashboardSummaryAsync();

    Task<List<AdminBookingDto>> GetRecentBookingsAsync();

    Task<List<AdminBookingDto>> GetAllBookingsAsync();

    Task<bool> UpdateBookingStatusAsync(int adminBookingId, string status);

    Task<List<RevenueReportDto>> GetRevenueReportAsync();

    Task<List<CancellationReportDto>> GetCancellationReportAsync();
}
