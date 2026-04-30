using AdminService.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace AdminService.Infrastructure.Data;

public class AdminDbContext : DbContext
{
    public AdminDbContext(DbContextOptions<AdminDbContext> options) : base(options)
    {
    }

    public DbSet<AdminBooking> AdminBookings => Set<AdminBooking>();
    public DbSet<AuditLog> AuditLogs => Set<AuditLog>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<AdminBooking>(entity =>
        {
            entity.HasKey(x => x.AdminBookingId);

            entity.Property(x => x.GuestName).IsRequired().HasMaxLength(150);
            entity.Property(x => x.GuestEmail).IsRequired().HasMaxLength(150);
            entity.Property(x => x.HotelName).IsRequired().HasMaxLength(150);
            entity.Property(x => x.RoomTypeName).IsRequired().HasMaxLength(150);
            entity.Property(x => x.PaymentMethod).HasMaxLength(50);
            entity.Property(x => x.TransactionId).HasMaxLength(100);
            entity.Property(x => x.TotalAmount).HasColumnType("decimal(18,2)");
        });

        modelBuilder.Entity<AuditLog>(entity =>
        {
            entity.HasKey(x => x.AuditLogId);

            entity.Property(x => x.Action).IsRequired().HasMaxLength(100);
            entity.Property(x => x.EntityName).IsRequired().HasMaxLength(100);
            entity.Property(x => x.Notes).HasMaxLength(500);
        });
    }
}
