using AdminService.Application.Interfaces;
using AdminService.Domain.Entities;
using AdminService.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace AdminService.Infrastructure.Repositories;

public class AdminRepository : IAdminRepository
{
    private readonly AdminDbContext _context;

    public AdminRepository(AdminDbContext context)
    {
        _context = context;
    }

    public async Task<List<AdminBooking>> GetAllBookingsAsync()
    {
        return await _context.AdminBookings
            .OrderByDescending(x => x.CreatedAt)
            .ToListAsync();
    }

    public async Task<List<AdminBooking>> GetRecentBookingsAsync()
    {
        return await _context.AdminBookings
            .OrderByDescending(x => x.CreatedAt)
            .Take(10)
            .ToListAsync();
    }

    public async Task<AdminBooking?> GetBookingByIdAsync(int adminBookingId)
    {
        return await _context.AdminBookings
            .FirstOrDefaultAsync(x => x.AdminBookingId == adminBookingId);
    }

    public async Task SaveChangesAsync()
    {
        await _context.SaveChangesAsync();
    }

    public async Task<List<AuditLog>> GetAuditLogsAsync()
    {
        return await _context.AuditLogs
            .OrderByDescending(x => x.CreatedAt)
            .ToListAsync();
    }
}
