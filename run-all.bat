@echo off
echo Starting StayEasy Microservices...

start "Identity Service" cmd /k "cd IdentityService\IdentityService.API && dotnet run"
start "Catalog Service" cmd /k "cd CatalogService\CatalogService.API && dotnet run"
start "Booking Service" cmd /k "cd BookingService\BookingService.API && dotnet run"
start "Admin Service" cmd /k "cd AdminService\AdminService.API && dotnet run"
start "API Gateway" cmd /k "cd ApiGateway && dotnet run"
start "Frontend" cmd /k "cd stayeasy-frontend && npm run dev"

echo All services started!
