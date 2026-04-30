namespace CatalogService.Application.DTOs;

public class DestinationDto
{
    public int DestinationId { get; set; }

    public string CityName { get; set; } = string.Empty;

    public string Country { get; set; } = string.Empty;

    public string ImageUrl { get; set; } = string.Empty;

    public bool FeaturedFlag { get; set; }
}
