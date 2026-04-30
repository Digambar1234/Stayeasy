using IdentityService.Domain.Entities;
using IdentityService.Domain.Enums;

namespace IdentityService.Infrastructure.Data.Seed;

public static class IdentitySeedData
{
    public static async Task SeedAdminAsync(IdentityDbContext context)
    {
        if (context.Users.Any(x => x.Email == "admin@stayeasy.com"))
        {
            return;
        }

        var adminUser = new User
        {
            FirstName = "System",
            LastName = "Admin",
            Email = "admin@stayeasy.com",
            PhoneNumber = "9999999999",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin@123"),
            Role = UserRole.Admin,
            Status = UserStatus.Active,
            CreatedAt = DateTime.UtcNow
        };

        context.Users.Add(adminUser);
        await context.SaveChangesAsync();
    }
}
