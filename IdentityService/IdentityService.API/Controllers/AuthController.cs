using IdentityService.Application.DTOs;
using IdentityService.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace IdentityService.API.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;
    private readonly IOtpService _otpService;

    public AuthController(IAuthService authService, IOtpService otpService)
    {
        _authService = authService;
        _otpService = otpService;
    }

    [HttpPost("signup")]
    public async Task<IActionResult> Register([FromBody] RegisterRequestDto request)
    {
        var response = await _authService.RegisterAsync(request);

        if (!response.IsSuccess)
        {
            return Conflict(response);
        }

        return Ok(response);
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequestDto request)
    {
        var response = await _authService.LoginAsync(request);

        if (!response.IsSuccess)
        {
            return Unauthorized(response);
        }

        return Ok(response);
    }

    [HttpPost("otp/send")]
    public async Task<IActionResult> SendOtp([FromBody] OtpRequestDto request)
    {
        var result = await _otpService.GenerateAndSendOtpAsync(request.EmailOrPhone);

        if (!result.Success)
        {
            return BadRequest(new { Message = result.Message });
        }

        return Ok(new { Message = "OTP sent successfully." });
    }

    [HttpPost("otp/resend")]
    public async Task<IActionResult> ResendOtp([FromBody] OtpRequestDto request)
    {
        var result = await _otpService.GenerateAndSendOtpAsync(request.EmailOrPhone);

        if (!result.Success)
        {
            return BadRequest(new { Message = result.Message });
        }

        return Ok(new { Message = "OTP resent successfully." });
    }

    [HttpPost("otp/verify")]
    public async Task<IActionResult> VerifyOtp([FromBody] OtpVerifyDto request)
    {
        var isValid = await _otpService.ValidateOtpAsync(request.EmailOrPhone, request.Otp);

        if (!isValid)
        {
            return Unauthorized(new { Message = "Invalid or expired OTP." });
        }

        var response = await _authService.LoginWithOtpAsync(request);

        if (!response.IsSuccess)
        {
            return Unauthorized(response);
        }

        return Ok(response);
    }
}
