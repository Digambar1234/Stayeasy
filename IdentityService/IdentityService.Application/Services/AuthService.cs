using IdentityService.Application.DTOs;
using IdentityService.Application.Interfaces;
using IdentityService.Domain.Entities;
using IdentityService.Domain.Enums;

namespace IdentityService.Application.Services;

public class AuthService : IAuthService
{
    private readonly IUserRepository _userRepository;
    private readonly IPasswordHasher _passwordHasher;
    private readonly ITokenService _tokenService;

    public AuthService(
        IUserRepository userRepository,
        IPasswordHasher passwordHasher,
        ITokenService tokenService)
    {
        _userRepository = userRepository;
        _passwordHasher = passwordHasher;
        _tokenService = tokenService;
    }

    public async Task<AuthResponseDto> RegisterAsync(RegisterRequestDto request)
    {
        var existingUser = await _userRepository.GetByEmailAsync(request.Email.Trim().ToLower());

        if (existingUser != null)
        {
            return new AuthResponseDto
            {
                IsSuccess = false,
                Message = "Email already registered."
            };
        }

        var user = new User
        {
            FirstName = request.FirstName.Trim(),
            LastName = request.LastName.Trim(),
            Email = request.Email.Trim().ToLower(),
            PhoneNumber = request.PhoneNumber.Trim(),
            PasswordHash = _passwordHasher.HashPassword(request.Password),
            Role = UserRole.Guest,
            Status = UserStatus.Active,
            CreatedAt = DateTime.UtcNow
        };

        await _userRepository.AddAsync(user);

        var token = _tokenService.GenerateToken(user);

        return new AuthResponseDto
        {
            IsSuccess = true,
            Message = "Registration successful.",
            Token = token,
            Email = user.Email,
            FullName = $"{user.FirstName} {user.LastName}",
            Role = user.Role.ToString()
        };
    }

    public async Task<AuthResponseDto> LoginAsync(LoginRequestDto request)
    {
        var user = await _userRepository.GetByEmailAsync(request.Email.Trim().ToLower());

        if (user == null)
        {
            return new AuthResponseDto
            {
                IsSuccess = false,
                Message = "Invalid email or password."
            };
        }

        if (user.Status != UserStatus.Active)
        {
            return new AuthResponseDto
            {
                IsSuccess = false,
                Message = "Your account is inactive."
            };
        }

        var isPasswordValid = _passwordHasher.VerifyPassword(request.Password, user.PasswordHash);

        if (!isPasswordValid)
        {
            return new AuthResponseDto
            {
                IsSuccess = false,
                Message = "Invalid email or password."
            };
        }

        var token = _tokenService.GenerateToken(user);

        return new AuthResponseDto
        {
            IsSuccess = true,
            Message = "Login successful.",
            Token = token,
            Email = user.Email,
            FullName = $"{user.FirstName} {user.LastName}",
            Role = user.Role.ToString()
        };
    }

    public async Task<AuthResponseDto> LoginWithOtpAsync(OtpVerifyDto request)
    {
        var targetEmailOrPhone = request.EmailOrPhone.Trim().ToLower();
        var user = await _userRepository.GetByEmailAsync(targetEmailOrPhone);

        if (user == null)
        {
            // Flow: Create user if new
            var prefix = targetEmailOrPhone.Contains("@") 
                ? targetEmailOrPhone.Split('@')[0] 
                : "User";
            
            // Capitalize first letter
            if (!string.IsNullOrEmpty(prefix))
            {
                prefix = char.ToUpper(prefix[0]) + prefix.Substring(1);
            }

            user = new User
            {
                FirstName = prefix,
                LastName = "OTP", // as per user instruction for required field
                Email = targetEmailOrPhone,
                PhoneNumber = targetEmailOrPhone.Contains("@") ? string.Empty : targetEmailOrPhone,
                PasswordHash = _passwordHasher.HashPassword(Guid.NewGuid().ToString()), // random unguessable password
                Role = UserRole.Guest,
                Status = UserStatus.Active,
                CreatedAt = DateTime.UtcNow
            };

            await _userRepository.AddAsync(user);
        }

        if (user.Status != UserStatus.Active)
        {
            return new AuthResponseDto
            {
                IsSuccess = false,
                Message = "Your account is inactive."
            };
        }

        var token = _tokenService.GenerateToken(user);

        return new AuthResponseDto
        {
            IsSuccess = true,
            Message = "OTP Login successful.",
            Token = token,
            Email = user.Email,
            FullName = $"{user.FirstName} {(user.LastName == "OTP" ? "" : user.LastName)}".Trim(),
            Role = user.Role.ToString()
        };
    }

    public async Task<UserProfileDto?> GetProfileAsync(int userId)
    {
        var user = await _userRepository.GetByIdAsync(userId);

        if (user == null)
        {
            return null;
        }

        return new UserProfileDto
        {
            UserId = user.UserId,
            FirstName = user.FirstName,
            LastName = user.LastName,
            Email = user.Email,
            PhoneNumber = user.PhoneNumber,
            Role = user.Role.ToString(),
            Status = user.Status.ToString()
        };
    }

    public async Task<bool> UpdateProfileAsync(int userId, UpdateProfileRequestDto request)
    {
        var user = await _userRepository.GetByIdAsync(userId);

        if (user == null)
        {
            return false;
        }

        user.FirstName = request.FirstName.Trim();
        user.LastName = request.LastName.Trim();
        user.PhoneNumber = request.PhoneNumber.Trim();
        user.UpdatedAt = DateTime.UtcNow;

        await _userRepository.UpdateAsync(user);

        return true;
    }

    public async Task<List<UserProfileDto>> GetAllUsersAsync()
    {
        var users = await _userRepository.GetAllAsync();

        return users.Select(user => new UserProfileDto
        {
            UserId = user.UserId,
            FirstName = user.FirstName,
            LastName = user.LastName,
            Email = user.Email,
            PhoneNumber = user.PhoneNumber,
            Role = user.Role.ToString(),
            Status = user.Status.ToString()
        }).ToList();
    }

    public async Task<bool> UpdateUserStatusAsync(int userId, bool isActive)
    {
        var user = await _userRepository.GetByIdAsync(userId);

        if (user == null)
        {
            return false;
        }

        user.Status = isActive ? UserStatus.Active : UserStatus.Inactive;
        user.UpdatedAt = DateTime.UtcNow;

        await _userRepository.UpdateAsync(user);

        return true;
    }
}
