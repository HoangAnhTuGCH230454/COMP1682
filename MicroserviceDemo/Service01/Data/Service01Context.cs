using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Service01.Models;

namespace Service01.Data
{
    public class Service01Context : DbContext
    {
        public Service01Context (DbContextOptions<Service01Context> options)
            : base(options)
        {
        }

        public DbSet<Service01.Models.Word> Word { get; set; } = default!;
    }
}
