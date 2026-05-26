using System;

namespace VetroVivo.Backend.Models
{
    public class Product
    {
        public Guid ProductId { get; set; }
        public string? Sku { get; set; }
        public string? Name { get; set; }
        public decimal? BasePrice { get; set; }
        public decimal? SalePrice { get; set; }
        public string? Description { get; set; }
    }

    public class ProductCreate
    {
        public Guid StoreId { get; set; }
        public string? Sku { get; set; }
        public string? Name { get; set; }
        public decimal BasePrice { get; set; }
        public string? Description { get; set; }
    }
}
