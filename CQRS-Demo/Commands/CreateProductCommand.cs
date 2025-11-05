using System;
using MediatR;
using CQRS_Demo.Models;

namespace CQRS_Demo.Commands
{
    public class CreateProductCommand : IRequest<Product>
    {
        public string Name { get; set; } = string.Empty;
        public decimal Price { get; set; }
    }
}
