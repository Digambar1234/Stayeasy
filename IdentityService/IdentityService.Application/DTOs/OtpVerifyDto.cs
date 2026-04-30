namespace IdentityService.Application.DTOs;

public class OtpVerifyDto
{
    public string EmailOrPhone { get; set; } = string.Empty;
    public string Otp { get; set; } = string.Empty;
}
