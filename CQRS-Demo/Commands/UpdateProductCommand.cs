using MediatR;
using CQRS_Demo.Models;

namespace CQRS_Demo.Commands
{
    public class UpdateProductCommand : IRequest<Product?>
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public decimal Price { get; set; }
    }
}
