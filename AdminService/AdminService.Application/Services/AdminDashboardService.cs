using AdminService.Application.DTOs;
using AdminService.Application.Interfaces;
using AdminService.Domain.Entities;
using AdminService.Domain.Enums;

namespace AdminService.Application.Services;

public class AdminDashboardService : IAdminDashboardService
{
    private readonly IAdminRepository _adminRepository;

    public AdminDashboardService(IAdminRepository adminRepository)
    {
        _adminRepository = adminRepository;
    }

    public async Task<DashboardSummaryDto> GetDashboardSummaryAsync()
    {
        var bookings = await _adminRepository.GetAllBookingsAsync();

        var totalBookings = bookings.Count;
        var activeBookings = bookings.Count(x =>
            x.Status == AdminBookingStatus.Confirmed ||
            x.Status == AdminBookingStatus.CheckedIn ||
            x.Status == AdminBookingStatus.CheckedOut);

        var revenueToday = bookings
            .Where(x => x.CreatedAt.Date == DateTime.UtcNow.Date &&
                        x.Status != AdminBookingStatus.Cancelled &&
                        x.Status != AdminBookingStatus.PaymentFailed)
            .Sum(x => x.TotalAmount);

        var cancelledCount = bookings.Count(x => x.Status == AdminBookingStatus.Cancelled);
        var cancellationRate = totalBookings == 0 ? 0 : (decimal)cancelledCount / totalBookings * 100;

        return new DashboardSummaryDto
        {
            TotalBookings = totalBookings,
            ActiveBookings = activeBookings,
            RevenueToday = revenueToday,
            CancellationRate = Math.Round(cancellationRate, 2)
        };
    }

    public async Task<List<AdminBookingDto>> GetRecentBookingsAsync()
    {
        var bookings = await _adminRepository.GetRecentBookingsAsync();
        return bookings.Select(MapBooking).ToList();
    }

    public async Task<List<AdminBookingDto>> GetAllBookingsAsync()
    {
        var bookings = await _adminRepository.GetAllBookingsAsync();
        return bookings.Select(MapBooking).ToList();
    }

    public async Task<bool> UpdateBookingStatusAsync(int adminBookingId, string status)
    {
        var booking = await _adminRepository.GetBookingByIdAsync(adminBookingId);

        if (booking == null)
        {
            return false;
        }

        if (!Enum.TryParse<AdminBookingStatus>(status, true, out var parsedStatus))
        {
            return false;
        }

        booking.Status = parsedStatus;
        await _adminRepository.SaveChangesAsync();

        return true;
    }

    public async Task<List<RevenueReportDto>> GetRevenueReportAsync()
    {
        var bookings = await _adminRepository.GetAllBookingsAsync();

        return bookings
            .Where(x => x.Status != AdminBookingStatus.Cancelled && x.Status != AdminBookingStatus.PaymentFailed)
            .GroupBy(x => x.HotelName)
            .Select(group => new RevenueReportDto
            {
                HotelName = group.Key,
                TotalBookings = group.Count(),
                Revenue = group.Sum(x => x.TotalAmount)
            })
            .OrderByDescending(x => x.Revenue)
            .ToList();
    }

    public async Task<List<CancellationReportDto>> GetCancellationReportAsync()
    {
        var bookings = await _adminRepository.GetAllBookingsAsync();

        return bookings
            .Where(x => x.Status == AdminBookingStatus.Cancelled)
            .GroupBy(x => x.HotelName)
            .Select(group => new CancellationReportDto
            {
                HotelName = group.Key,
                CancelledBookings = group.Count()
            })
            .OrderByDescending(x => x.CancelledBookings)
            .ToList();
    }

    private static AdminBookingDto MapBooking(AdminBooking booking)
    {
        return new AdminBookingDto
        {
            AdminBookingId = booking.AdminBookingId,
            OriginalBookingId = booking.OriginalBookingId,
            UserId = booking.UserId,
            GuestName = booking.GuestName,
            GuestEmail = booking.GuestEmail,
            HotelName = booking.HotelName,
            RoomTypeName = booking.RoomTypeName,
            CheckInDate = booking.CheckInDate,
            CheckOutDate = booking.CheckOutDate,
            TotalAmount = booking.TotalAmount,
            PaymentMethod = booking.PaymentMethod,
            TransactionId = booking.TransactionId,
            Status = booking.Status.ToString(),
            CreatedAt = booking.CreatedAt
        };
    }
}
