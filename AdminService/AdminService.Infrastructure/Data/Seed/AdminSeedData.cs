using AdminService.Domain.Entities;
using AdminService.Domain.Enums;

namespace AdminService.Infrastructure.Data.Seed;

public static class AdminSeedData
{
    public static async Task SeedAsync(AdminDbContext context)
    {
        if (context.AdminBookings.Any())
        {
            return;
        }

        context.AdminBookings.AddRange(
            new AdminBooking
            {
                OriginalBookingId = 1,
                UserId = 2,
                GuestName = "Digambar Shukla",
                GuestEmail = "digambar@example.com",
                HotelName = "Le Grand Paris",
                RoomTypeName = "Deluxe Double Room",
                CheckInDate = DateTime.UtcNow.AddDays(5),
                CheckOutDate = DateTime.UtcNow.AddDays(8),
                TotalAmount = 555,
                PaymentMethod = "UPI",
                TransactionId = "TXN-ADMIN001",
                Status = AdminBookingStatus.Confirmed,
                CreatedAt = DateTime.UtcNow
            },
            new AdminBooking
            {
                OriginalBookingId = 2,
                UserId = 3,
                GuestName = "John Smith",
                GuestEmail = "john@example.com",
                HotelName = "Marriott Champs",
                RoomTypeName = "Standard Room",
                CheckInDate = DateTime.UtcNow.AddDays(2),
                CheckOutDate = DateTime.UtcNow.AddDays(4),
                TotalAmount = 240,
                PaymentMethod = "Debit Card",
                TransactionId = "TXN-ADMIN002",
                Status = AdminBookingStatus.Cancelled,
                CreatedAt = DateTime.UtcNow
            },
            new AdminBooking
            {
                OriginalBookingId = 3,
                UserId = 4,
                GuestName = "Alice Brown",
                GuestEmail = "alice@example.com",
                HotelName = "Le Grand Paris",
                RoomTypeName = "Superior Suite",
                CheckInDate = DateTime.UtcNow.AddDays(1),
                CheckOutDate = DateTime.UtcNow.AddDays(3),
                TotalAmount = 640,
                PaymentMethod = "Credit Card",
                TransactionId = "TXN-ADMIN003",
                Status = AdminBookingStatus.CheckedIn,
                CreatedAt = DateTime.UtcNow
            }
        );

        context.AuditLogs.Add(new AuditLog
        {
            Action = "Seed",
            EntityName = "AdminBooking",
            EntityId = 0,
            Notes = "Initial admin booking seed data inserted.",
            CreatedAt = DateTime.UtcNow
        });

        await context.SaveChangesAsync();
    }
}
