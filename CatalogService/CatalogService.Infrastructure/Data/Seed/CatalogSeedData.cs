using CatalogService.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace CatalogService.Infrastructure.Data.Seed;

public static class CatalogSeedData
{
    public static async Task SeedAsync(CatalogDbContext context)
    {
        // Force replace data for the redesign requirements
        context.Destinations.RemoveRange(context.Destinations);
        context.Hotels.RemoveRange(context.Hotels);
        await context.SaveChangesAsync();

        context.Destinations.AddRange(
            new Destination { CityName = "Paris", Country = "France", ImageUrl = "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=800&q=80", FeaturedFlag = true },
            new Destination { CityName = "London", Country = "UK", ImageUrl = "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80", FeaturedFlag = true },
            new Destination { CityName = "Dubai", Country = "UAE", ImageUrl = "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80", FeaturedFlag = true },
            new Destination { CityName = "New York", Country = "USA", ImageUrl = "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80", FeaturedFlag = true },
            new Destination { CityName = "Tokyo", Country = "Japan", ImageUrl = "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80", FeaturedFlag = true },
            new Destination { CityName = "Bali", Country = "Indonesia", ImageUrl = "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80", FeaturedFlag = true },
            new Destination { CityName = "Maldives", Country = "Maldives", ImageUrl = "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80", FeaturedFlag = true },
            new Destination { CityName = "Santorini", Country = "Greece", ImageUrl = "https://images.unsplash.com/photo-1560170433-c0af82f14a51?auto=format&fit=crop&w=800&q=80", FeaturedFlag = true }
        );

        var hotels = new List<Hotel>
        {
            // Paris
            new Hotel {
                Name = "Le Bristol Paris", Description = "An icon of French elegance and art de vivre offering exquisite rooftop views and culinary masterpieces.",
                City = "Paris", Country = "France", Address = "112 Rue du Faubourg Saint-Honoré", StarRating = 5, IsActive = true, CreatedAt = DateTime.UtcNow,
                ImageUrl = "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80",
                RoomTypes = new List<RoomType> {
                    new RoomType { Name = "Deluxe Room", Description = "Elegant Parisian decor with courtyard views.", MaxGuests = 2, PricePerNight = 850, TotalRooms = 15, IsActive = true },
                    new RoomType { Name = "Prestige Suite", Description = "Spacious suite with a separate living area.", MaxGuests = 4, PricePerNight = 1500, TotalRooms = 5, IsActive = true }
                }
            },
            new Hotel {
                Name = "Hotel Lutetia", Description = "The only grand luxury hotel on the Left Bank in Paris, combining heritage with contemporary design.",
                City = "Paris", Country = "France", Address = "45 Boulevard Raspail", StarRating = 5, IsActive = true, CreatedAt = DateTime.UtcNow,
                ImageUrl = "https://images.unsplash.com/photo-1551882547-ff40c0d5bf8f?auto=format&fit=crop&w=800&q=80",
                RoomTypes = new List<RoomType> {
                    new RoomType { Name = "Superior Room", Description = "Contemporary design with luxury amenities.", MaxGuests = 2, PricePerNight = 600, TotalRooms = 20, IsActive = true }
                }
            },
            // London
            new Hotel {
                Name = "The Savoy", Description = "A legendary luxury hotel located on the Strand in the heart of the West End.",
                City = "London", Country = "UK", Address = "Strand, London WC2R 0EZ", StarRating = 5, IsActive = true, CreatedAt = DateTime.UtcNow,
                ImageUrl = "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
                RoomTypes = new List<RoomType> {
                    new RoomType { Name = "Luxury King", Description = "Classic Edwardian or Art Deco style.", MaxGuests = 2, PricePerNight = 750, TotalRooms = 30, IsActive = true },
                    new RoomType { Name = "River View Suite", Description = "Panoramic views of the River Thames.", MaxGuests = 3, PricePerNight = 1800, TotalRooms = 10, IsActive = true }
                }
            },
            new Hotel {
                Name = "The Ned", Description = "Set in the former Midland Bank building, featuring 250 bedrooms and ten restaurants.",
                City = "London", Country = "UK", Address = "27 Poultry, London EC2R 8AJ", StarRating = 4, IsActive = true, CreatedAt = DateTime.UtcNow,
                ImageUrl = "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?auto=format&fit=crop&w=800&q=80",
                RoomTypes = new List<RoomType> {
                    new RoomType { Name = "Crash Pad", Description = "Intimate and perfectly formed for a short stay.", MaxGuests = 2, PricePerNight = 350, TotalRooms = 50, IsActive = true }
                }
            },
            // Dubai
            new Hotel {
                Name = "Burj Al Arab Jumeirah", Description = "The world's most luxurious hotel, striking sail-shaped silhouette on its own island.",
                City = "Dubai", Country = "UAE", Address = "Jumeirah St, Dubai", StarRating = 5, IsActive = true, CreatedAt = DateTime.UtcNow,
                ImageUrl = "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80",
                RoomTypes = new List<RoomType> {
                    new RoomType { Name = "Deluxe Marina Suite", Description = "Stunning views of the Arabian Gulf.", MaxGuests = 4, PricePerNight = 1200, TotalRooms = 40, IsActive = true },
                    new RoomType { Name = "Panoramic Suite", Description = "180-degree views of Dubai.", MaxGuests = 4, PricePerNight = 2500, TotalRooms = 15, IsActive = true }
                }
            },
            new Hotel {
                Name = "Atlantis, The Palm", Description = "Ocean-themed resort featuring underwater suites and aquatic parks.",
                City = "Dubai", Country = "UAE", Address = "Crescent Rd, The Palm Jumeirah", StarRating = 5, IsActive = true, CreatedAt = DateTime.UtcNow,
                ImageUrl = "https://images.unsplash.com/photo-1582610116397-edb318620f90?auto=format&fit=crop&w=800&q=80",
                RoomTypes = new List<RoomType> {
                    new RoomType { Name = "Ocean King Room", Description = "Partial or full views of the Arabian Sea.", MaxGuests = 2, PricePerNight = 450, TotalRooms = 100, IsActive = true },
                    new RoomType { Name = "Underwater Suite", Description = "Floor-to-ceiling views of the Ambassador Lagoon.", MaxGuests = 3, PricePerNight = 6000, TotalRooms = 2, IsActive = true }
                }
            },
            // New York
            new Hotel {
                Name = "The Plaza Hotel", Description = "At the crossroads of Central Park and 5th Avenue, a New York icon offering unparalleled luxury.",
                City = "New York", Country = "USA", Address = "768 5th Ave", StarRating = 5, IsActive = true, CreatedAt = DateTime.UtcNow,
                ImageUrl = "https://images.unsplash.com/photo-1574643156929-51fa098b0394?auto=format&fit=crop&w=800&q=80",
                RoomTypes = new List<RoomType> {
                    new RoomType { Name = "Plaza Room", Description = "Elegantly appointed with Beaux Arts decor.", MaxGuests = 2, PricePerNight = 895, TotalRooms = 40, IsActive = true },
                    new RoomType { Name = "Edwardian Suite", Description = "Spacious suite with Central Park views.", MaxGuests = 4, PricePerNight = 2200, TotalRooms = 15, IsActive = true }
                }
            },
            new Hotel {
                Name = "1 Hotel Brooklyn Bridge", Description = "Eco-luxury sanctuary right beside the Brooklyn Bridge with skyline views of Manhattan.",
                City = "New York", Country = "USA", Address = "60 Furman St, Brooklyn", StarRating = 4, IsActive = true, CreatedAt = DateTime.UtcNow,
                ImageUrl = "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=800&q=80",
                RoomTypes = new List<RoomType> {
                    new RoomType { Name = "Bridge King", Description = "Spectacular views of the Manhattan skyline.", MaxGuests = 2, PricePerNight = 550, TotalRooms = 60, IsActive = true }
                }
            },
            // Mumbai
            new Hotel {
                Name = "The Taj Mahal Palace", Description = "A defining structure of Mumbai's skyline, this heritage hotel offers sea views and unparalleled Indian hospitality.",
                City = "Mumbai", Country = "India", Address = "Apollo Bunder", StarRating = 5, IsActive = true, CreatedAt = DateTime.UtcNow,
                ImageUrl = "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
                RoomTypes = new List<RoomType> {
                    new RoomType { Name = "Luxury Sea View", Description = "Breathtaking views of the Gateway of India.", MaxGuests = 2, PricePerNight = 350, TotalRooms = 80, IsActive = true },
                    new RoomType { Name = "Taj Club Room", Description = "Exclusive access to the Taj Club lounge.", MaxGuests = 2, PricePerNight = 550, TotalRooms = 20, IsActive = true }
                }
            },
            new Hotel {
                Name = "Oberoi Mumbai", Description = "Modern luxury standing tall on Marine Drive with spectacular ocean views.",
                City = "Mumbai", Country = "India", Address = "Nariman Point", StarRating = 5, IsActive = true, CreatedAt = DateTime.UtcNow,
                ImageUrl = "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
                RoomTypes = new List<RoomType> {
                    new RoomType { Name = "Premier Ocean View", Description = "Spacious rooms overlooking the Arabian Sea.", MaxGuests = 2, PricePerNight = 280, TotalRooms = 50, IsActive = true }
                }
            },
            // Goa
            new Hotel {
                Name = "W Goa", Description = "Vibrant, high-energy beachfront resort nestled between the jungle and Vagator Beach.",
                City = "Goa", Country = "India", Address = "Vagator Beach", StarRating = 4, IsActive = true, CreatedAt = DateTime.UtcNow,
                ImageUrl = "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80",
                RoomTypes = new List<RoomType> {
                    new RoomType { Name = "Wonderful Room", Description = "Chic decor with a private balcony.", MaxGuests = 2, PricePerNight = 180, TotalRooms = 40, IsActive = true },
                    new RoomType { Name = "Marvelous Suite", Description = "Living area with spectacular sea views.", MaxGuests = 4, PricePerNight = 450, TotalRooms = 10, IsActive = true }
                }
            },
            new Hotel {
                Name = "Taj Exotica Resort & Spa", Description = "A Mediterranean-style, 56-acre beachfront resort in Benaulim overlooking the Arabian Sea.",
                City = "Goa", Country = "India", Address = "Benaulim", StarRating = 5, IsActive = true, CreatedAt = DateTime.UtcNow,
                ImageUrl = "https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4?auto=format&fit=crop&w=800&q=80",
                RoomTypes = new List<RoomType> {
                    new RoomType { Name = "Premium Villa Garden View", Description = "Luxury villa with beautiful tropical gardens.", MaxGuests = 3, PricePerNight = 250, TotalRooms = 30, IsActive = true }
                }
            },
            // Tokyo
            new Hotel {
                Name = "Aman Tokyo", Description = "Urban sanctuary high above the impressive Otemachi Tower, offering serene luxury.",
                City = "Tokyo", Country = "Japan", Address = "The Otemachi Tower, 1-5-6 Otemachi", StarRating = 5, IsActive = true, CreatedAt = DateTime.UtcNow,
                ImageUrl = "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
                RoomTypes = new List<RoomType> {
                    new RoomType { Name = "Premier Room", Description = "Traditional Japanese aesthetics with city views.", MaxGuests = 2, PricePerNight = 1100, TotalRooms = 25, IsActive = true },
                    new RoomType { Name = "Aman Suite", Description = "Expansive suite with panoramic views of Tokyo.", MaxGuests = 4, PricePerNight = 3500, TotalRooms = 5, IsActive = true }
                }
            },
            new Hotel {
                Name = "Park Hyatt Tokyo", Description = "A luxury hotel defining the modern Tokyo experience from atop Shinjuku Park Tower.",
                City = "Tokyo", Country = "Japan", Address = "3-7-1-2 Nishi-Shinjuku", StarRating = 5, IsActive = true, CreatedAt = DateTime.UtcNow,
                ImageUrl = "https://images.unsplash.com/photo-1542314831-c6a4d14d8373?auto=format&fit=crop&w=800&q=80",
                RoomTypes = new List<RoomType> {
                    new RoomType { Name = "Park King", Description = "Elegant styling overlooking Shinjuku.", MaxGuests = 2, PricePerNight = 650, TotalRooms = 80, IsActive = true }
                }
            },
            // Bali
            new Hotel {
                Name = "AYANA Resort Bali", Description = "Stunning clifftop resort perched above Jimbaran Bay, famous for the Rock Bar.",
                City = "Bali", Country = "Indonesia", Address = "Jimbaran, Bali", StarRating = 5, IsActive = true, CreatedAt = DateTime.UtcNow,
                ImageUrl = "https://images.unsplash.com/photo-1580238053495-b9720401fd45?auto=format&fit=crop&w=800&q=80",
                RoomTypes = new List<RoomType> {
                    new RoomType { Name = "Resort View Room", Description = "Elegant balinese decor with garden views.", MaxGuests = 2, PricePerNight = 250, TotalRooms = 150, IsActive = true },
                    new RoomType { Name = "Ocean View Villa", Description = "Private villa with plunge pool.", MaxGuests = 2, PricePerNight = 800, TotalRooms = 30, IsActive = true }
                }
            },
            new Hotel {
                Name = "The Udaya Resorts and Spa", Description = "A tranquil retreat nestled amidst lush greenery in Ubud.",
                City = "Bali", Country = "Indonesia", Address = "Ubud, Bali", StarRating = 4, IsActive = true, CreatedAt = DateTime.UtcNow,
                ImageUrl = "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
                RoomTypes = new List<RoomType> {
                    new RoomType { Name = "Suite Room", Description = "Cozy and rich in traditional arts.", MaxGuests = 2, PricePerNight = 120, TotalRooms = 40, IsActive = true }
                }
            },
            // Maldives
            new Hotel {
                Name = "Soneva Jani", Description = "Iconic overwater villas offering unparalleled luxury and sustainability in Noonu Atoll.",
                City = "Maldives", Country = "Maldives", Address = "Medhufaru Island, Noonu Atoll", StarRating = 5, IsActive = true, CreatedAt = DateTime.UtcNow,
                ImageUrl = "https://images.unsplash.com/photo-1439130490301-25e322d88054?auto=format&fit=crop&w=800&q=80",
                RoomTypes = new List<RoomType> {
                    new RoomType { Name = "Water Retreat", Description = "Overwater villa with a slide into the ocean.", MaxGuests = 4, PricePerNight = 2200, TotalRooms = 24, IsActive = true }
                }
            },
            // Santorini
            new Hotel {
                Name = "Canaves Oia Suites", Description = "Dazzling white suites cascading down the cliffside overlooking the caldera.",
                City = "Santorini", Country = "Greece", Address = "Oia", StarRating = 5, IsActive = true, CreatedAt = DateTime.UtcNow,
                ImageUrl = "https://images.unsplash.com/photo-1601581875039-e899893d520c?auto=format&fit=crop&w=800&q=80",
                RoomTypes = new List<RoomType> {
                    new RoomType { Name = "Junior Suite with Plunge Pool", Description = "Breathtaking views and private plunge pool.", MaxGuests = 2, PricePerNight = 850, TotalRooms = 15, IsActive = true }
                }
            }
        };

        context.Hotels.AddRange(hotels);
        await context.SaveChangesAsync();
    }
}
