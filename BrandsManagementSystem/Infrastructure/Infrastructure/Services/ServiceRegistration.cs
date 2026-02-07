using Application.Abstractions.Services.Configurations;
using Application.Abstractions.Token;
using Infrastructure.Services.Configurations;
using Infrastructure.Services.Token;
using Microsoft.Extensions.DependencyInjection;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Infrastructure.Services;

public static class ServiceRegistration
{
    public static void AddInfrastructureServices(this IServiceCollection services)
    {
       
        services.AddScoped<ITokenHandler, TokenHandler>();
 
        services.AddScoped<IApplicationService, ApplicationService>();
       
    }
}
