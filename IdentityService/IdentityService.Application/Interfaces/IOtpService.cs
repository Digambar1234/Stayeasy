using IdentityService.Application.DTOs;

namespace IdentityService.Application.Interfaces;

public interface IOtpService
{
    Task<(bool Success, string Message)> GenerateAndSendOtpAsync(string emailOrPhone);
    Task<bool> ValidateOtpAsync(string emailOrPhone, string otp);
}
