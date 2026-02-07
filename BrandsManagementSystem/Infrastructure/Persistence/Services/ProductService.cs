using Application.Abstractions.Services;
using Application.Repositories;
using Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Text.Json;
using System.Threading.Tasks;

namespace Persistence.Services;

public class ProductService : IProductService
{
    private readonly IProductReadRepository _productReadRepository;

    public ProductService(IProductReadRepository productReadRepository)
    {
        _productReadRepository = productReadRepository;

    }
    
}
