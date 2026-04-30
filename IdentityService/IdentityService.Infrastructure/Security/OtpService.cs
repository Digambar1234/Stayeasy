using IdentityService.Application.Interfaces;
using IdentityService.Domain.Entities;
using IdentityService.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Configuration;
using System.Net.Mail;
using System.Net;

namespace IdentityService.Infrastructure.Security;

public class OtpService : IOtpService
{
    private readonly IdentityDbContext _context;
    private readonly IPasswordHasher _passwordHasher;
    private readonly ILogger<OtpService> _logger;
    private readonly IConfiguration _configuration;

    public OtpService(IdentityDbContext context, IPasswordHasher passwordHasher, ILogger<OtpService> logger, IConfiguration configuration)
    {
        _context = context;
        _passwordHasher = passwordHasher;
        _logger = logger;
        _configuration = configuration;
    }

    public async Task<(bool Success, string Message)> GenerateAndSendOtpAsync(string emailOrPhone)
    {
        var record = await _context.OtpRecords.FirstOrDefaultAsync(x => x.EmailOrPhone == emailOrPhone);
        
        if (record != null && record.CreatedAt > DateTime.UtcNow.AddSeconds(-30))
        {
            // Cooldown of 30 seconds
            return (false, "Please wait before requesting another OTP.");
        }

        var random = new Random();
        var otp = random.Next(100000, 999999).ToString();
        var hash = _passwordHasher.HashPassword(otp);

        if (record == null)
        {
            record = new OtpRecord
            {
                EmailOrPhone = emailOrPhone,
                OtpHash = hash,
                ExpiryDate = DateTime.UtcNow.AddMinutes(5),
                IsUsed = false,
                AttemptCount = 0,
                CreatedAt = DateTime.UtcNow
            };
            _context.OtpRecords.Add(record);
        }
        else
        {
            record.OtpHash = hash;
            record.ExpiryDate = DateTime.UtcNow.AddMinutes(5);
            record.IsUsed = false;
            record.AttemptCount = 0;
            record.CreatedAt = DateTime.UtcNow;
            _context.OtpRecords.Update(record);
        }

        await _context.SaveChangesAsync();

        bool useConsoleFallback = false;
        bool.TryParse(_configuration["OtpSettings:UseConsoleFallback"], out useConsoleFallback);
        
        if (useConsoleFallback)
        {
            _logger.LogWarning("[DEVELOPER OTP] OTP for {EmailOrPhone} is: {Otp}", emailOrPhone, otp);
        }

        if (emailOrPhone.Contains("@"))
        {
            try
            {
                var smtpServer = _configuration["SmtpSettings:Server"];
                int smtpPort = 587;
                int.TryParse(_configuration["SmtpSettings:Port"], out smtpPort);
                var senderEmail = _configuration["SmtpSettings:SenderEmail"];
                var senderName = _configuration["SmtpSettings:SenderName"];
                var username = _configuration["SmtpSettings:Username"];
                var password = _configuration["SmtpSettings:Password"];

                if (string.IsNullOrEmpty(smtpServer) || string.IsNullOrEmpty(senderEmail))
                {
                    if (useConsoleFallback) return (true, "OTP generated and logged to console.");
                    return (false, "SMTP configuration is missing.");
                }

                using var client = new SmtpClient(smtpServer, smtpPort)
                {
                    Credentials = new NetworkCredential(username, password),
                    EnableSsl = true
                };

                var mailMessage = new MailMessage
                {
                    From = new MailAddress(senderEmail, senderName),
                    Subject = "StayEasy Verification Code",
                    Body = $"Your OTP is: {otp}. It is valid for 5 minutes.",
                    IsBodyHtml = false
                };
                mailMessage.To.Add(emailOrPhone);

                await client.SendMailAsync(mailMessage);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to send OTP email to {Email}", emailOrPhone);
                if (useConsoleFallback) return (true, "Failed to send email, but OTP was logged to console.");
                return (false, "Error occurred while sending OTP email.");
            }
        }
        else
        {
            if (!useConsoleFallback)
            {
                return (false, "SMS sending is not implemented yet.");
            }
        }

        return (true, "OTP sent successfully.");
    }

    public async Task<bool> ValidateOtpAsync(string emailOrPhone, string otp)
    {
        var record = await _context.OtpRecords.FirstOrDefaultAsync(x => x.EmailOrPhone == emailOrPhone);

        if (record == null || record.IsUsed || record.ExpiryDate < DateTime.UtcNow)
        {
            return false;
        }

        if (record.AttemptCount >= 5)
        {
            return false;
        }

        var isValid = _passwordHasher.VerifyPassword(otp, record.OtpHash);

        if (!isValid)
        {
            record.AttemptCount++;
            await _context.SaveChangesAsync();
            return false;
        }

        record.IsUsed = true;
        await _context.SaveChangesAsync();

        return true;
    }
}
