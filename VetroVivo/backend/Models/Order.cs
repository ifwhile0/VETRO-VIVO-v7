using System;

namespace VetroVivo.Backend.Models
{
    public class OrderSummary
    {
        public Guid OrderId { get; set; }
        public string? OrderNumber { get; set; }
        public Guid CustomerId { get; set; }
        public decimal GrandTotal { get; set; }
        public string? Status { get; set; }
        public DateTime? CreatedAt { get; set; }
    }

    public class OrderDetail : OrderSummary
    {
        public object? Items { get; set; }
    }
}
