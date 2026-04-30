namespace CatalogService.Application.DTOs;

public class AmenityDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
}

public class HotelImageDto
{
    public int Id { get; set; }
    public string ImageUrl { get; set; } = string.Empty;
    public bool IsPrimary { get; set; }
}
