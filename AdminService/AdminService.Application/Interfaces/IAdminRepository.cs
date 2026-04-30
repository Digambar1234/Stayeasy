using AdminService.Domain.Entities;

namespace AdminService.Application.Interfaces;

public interface IAdminRepository
{
    Task<List<AdminBooking>> GetAllBookingsAsync();

    Task<List<AdminBooking>> GetRecentBookingsAsync();

    Task<AdminBooking?> GetBookingByIdAsync(int adminBookingId);

    Task SaveChangesAsync();

    Task<List<AuditLog>> GetAuditLogsAsync();
}
