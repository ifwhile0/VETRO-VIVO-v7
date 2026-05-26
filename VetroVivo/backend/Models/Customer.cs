using System;

namespace VetroVivo.Backend.Models
{
    public class Customer
    {
        public Guid CustomerId { get; set; }
        public Guid StoreId { get; set; }
        public string? Email { get; set; }
        public string? FirstName { get; set; }
        public string? LastName { get; set; }
        public DateTime? CreatedAt { get; set; }
    }
}
