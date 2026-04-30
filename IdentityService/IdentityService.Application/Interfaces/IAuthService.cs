using IdentityService.Application.DTOs;

namespace IdentityService.Application.Interfaces;

public interface IAuthService
{
    Task<AuthResponseDto> RegisterAsync(RegisterRequestDto request);

    Task<AuthResponseDto> LoginAsync(LoginRequestDto request);
    
    Task<AuthResponseDto> LoginWithOtpAsync(OtpVerifyDto request);

    Task<UserProfileDto?> GetProfileAsync(int userId);

    Task<bool> UpdateProfileAsync(int userId, UpdateProfileRequestDto request);

    Task<List<UserProfileDto>> GetAllUsersAsync();

    Task<bool> UpdateUserStatusAsync(int userId, bool isActive);
}
