using CatalogService.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace CatalogService.Infrastructure.Data;

public class CatalogDbContext : DbContext
{
    public CatalogDbContext(DbContextOptions<CatalogDbContext> options) : base(options)
    {
    }

    public DbSet<Hotel> Hotels => Set<Hotel>();
    public DbSet<RoomType> RoomTypes => Set<RoomType>();
    public DbSet<Destination> Destinations => Set<Destination>();
    public DbSet<HotelImage> HotelImages => Set<HotelImage>();
    public DbSet<Amenity> Amenities => Set<Amenity>();
    public DbSet<HotelAmenity> HotelAmenities => Set<HotelAmenity>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Hotel>(entity =>
        {
            entity.HasKey(x => x.HotelId);

            entity.Property(x => x.Name).IsRequired().HasMaxLength(150);
            entity.Property(x => x.Description).HasMaxLength(2000);
            entity.Property(x => x.City).IsRequired().HasMaxLength(100);
            entity.Property(x => x.Country).IsRequired().HasMaxLength(100);
            entity.Property(x => x.Address).IsRequired().HasMaxLength(250);
            entity.Property(x => x.StarRating).IsRequired();
            entity.Property(x => x.PricePerNight).HasColumnType("decimal(18,2)");
            entity.Property(x => x.HotelType).HasMaxLength(100);
            entity.Property(x => x.ContactNumber).HasMaxLength(50);
            entity.Property(x => x.Email).HasMaxLength(100);
            entity.Property(x => x.CheckInTime).HasMaxLength(50);
            entity.Property(x => x.CheckOutTime).HasMaxLength(50);
            entity.Property(x => x.Status).IsRequired().HasMaxLength(50).HasDefaultValue("Active");

            entity.HasMany(x => x.RoomTypes)
                .WithOne(x => x.Hotel!)
                .HasForeignKey(x => x.HotelId)
                .OnDelete(DeleteBehavior.Cascade);

            entity.HasMany(x => x.Images)
                .WithOne(x => x.Hotel!)
                .HasForeignKey(x => x.HotelId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<HotelImage>(entity =>
        {
            entity.HasKey(x => x.Id);
            entity.Property(x => x.ImageUrl).IsRequired().HasMaxLength(500);
        });

        modelBuilder.Entity<Amenity>(entity =>
        {
            entity.HasKey(x => x.Id);
            entity.Property(x => x.Name).IsRequired().HasMaxLength(100);

            // Seed initial data
            entity.HasData(
                new Amenity { Id = 1, Name = "WiFi" },
                new Amenity { Id = 2, Name = "Pool" },
                new Amenity { Id = 3, Name = "Gym" },
                new Amenity { Id = 4, Name = "Spa" },
                new Amenity { Id = 5, Name = "Parking" },
                new Amenity { Id = 6, Name = "Restaurant" },
                new Amenity { Id = 7, Name = "Room Service" },
                new Amenity { Id = 8, Name = "Air Conditioning" },
                new Amenity { Id = 9, Name = "Breakfast" },
                new Amenity { Id = 10, Name = "Pet Friendly" }
            );
        });

        modelBuilder.Entity<HotelAmenity>(entity =>
        {
            entity.HasKey(x => new { x.HotelId, x.AmenityId });

            entity.HasOne(x => x.Hotel)
                .WithMany(h => h.HotelAmenities)
                .HasForeignKey(x => x.HotelId)
                .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne(x => x.Amenity)
                .WithMany(a => a.HotelAmenities)
                .HasForeignKey(x => x.AmenityId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<RoomType>(entity =>
        {
            entity.HasKey(x => x.RoomTypeId);

            entity.Property(x => x.Name).IsRequired().HasMaxLength(150);
            entity.Property(x => x.Description).HasMaxLength(500);
            entity.Property(x => x.PricePerNight).HasColumnType("decimal(18,2)");
        });

        modelBuilder.Entity<Destination>(entity =>
        {
            entity.HasKey(x => x.DestinationId);

            entity.Property(x => x.CityName).IsRequired().HasMaxLength(100);
            entity.Property(x => x.Country).IsRequired().HasMaxLength(100);
            entity.Property(x => x.ImageUrl).HasMaxLength(500);
        });
    }
}
