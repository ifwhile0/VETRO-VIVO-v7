using Dapper;
using Npgsql;
using System.Data;
using VetroVivo.Backend.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Configuration.AddJsonFile("appsettings.json", optional: false, reloadOnChange: true);

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy => policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());
});

var app = builder.Build();

app.UseCors();

var connString = builder.Configuration.GetConnectionString("DefaultConnection");

IDbConnection GetConn() => new NpgsqlConnection(connString);

app.MapGet("/api/health", () => Results.Ok(new { status = "ok" }));

app.MapGet("/api/products", async () =>
{
    using var c = GetConn();
    var items = await c.QueryAsync<Product>("SELECT product_id AS ProductId, sku AS Sku, name AS Name, base_price AS BasePrice, sale_price AS SalePrice, description AS Description FROM catalog.products ORDER BY created_at DESC LIMIT 200");
    return Results.Ok(items);
});

app.MapGet("/api/products/{id}", async (Guid id) =>
{
    using var c = GetConn();
    var item = await c.QuerySingleOrDefaultAsync<Product>("SELECT product_id AS ProductId, sku AS Sku, name AS Name, base_price AS BasePrice, sale_price AS SalePrice, description AS Description FROM catalog.products WHERE product_id = @Id", new { Id = id });
    return item is null ? Results.NotFound() : Results.Ok(item);
});

app.MapPost("/api/products", async (ProductCreate dto) =>
{
    using var c = GetConn();
    var id = Guid.NewGuid();
    var sql = @"INSERT INTO catalog.products (product_id, store_id, sku, name, base_price, description, status, created_at)
                VALUES (@Id, @StoreId, @Sku, @Name, @BasePrice, @Description, 'active', NOW())";
    await c.ExecuteAsync(sql, new { Id = id, StoreId = dto.StoreId, dto.Sku, dto.Name, dto.BasePrice, dto.Description });
    return Results.Created($"/api/products/{id}", new { id });
});

app.MapGet("/api/customers", async () =>
{
    using var c = GetConn();
    var items = await c.QueryAsync<Customer>("SELECT customer_id AS CustomerId, store_id AS StoreId, email AS Email, first_name AS FirstName, last_name AS LastName, created_at AS CreatedAt FROM core.customers ORDER BY created_at DESC LIMIT 200");
    return Results.Ok(items);
});

app.MapGet("/api/customers/{id}", async (Guid id) =>
{
    using var c = GetConn();
    var item = await c.QuerySingleOrDefaultAsync<Customer>("SELECT customer_id AS CustomerId, store_id AS StoreId, email AS Email, first_name AS FirstName, last_name AS LastName, created_at AS CreatedAt FROM core.customers WHERE customer_id = @Id", new { Id = id });
    return item is null ? Results.NotFound() : Results.Ok(item);
});

app.MapGet("/api/orders", async () =>
{
    using var c = GetConn();
    var items = await c.QueryAsync<OrderSummary>("SELECT order_id AS OrderId, order_number AS OrderNumber, customer_id AS CustomerId, grand_total AS GrandTotal, status AS Status, created_at AS CreatedAt FROM commerce.orders ORDER BY created_at DESC LIMIT 200");
    return Results.Ok(items);
});

app.MapGet("/api/orders/{id}", async (Guid id) =>
{
    using var c = GetConn();
    var item = await c.QuerySingleOrDefaultAsync<OrderDetail>(@"SELECT o.order_id AS OrderId, o.order_number AS OrderNumber, o.customer_id AS CustomerId, o.grand_total AS GrandTotal, o.status AS Status, o.created_at AS CreatedAt,
        (SELECT jsonb_agg(row_to_json(oi)) FROM (SELECT order_item_id, product_id, quantity, unit_price, total FROM commerce.order_items WHERE order_id = o.order_id) oi) AS Items
        FROM commerce.orders o WHERE o.order_id = @Id", new { Id = id });
    return item is null ? Results.NotFound() : Results.Ok(item);
});

app.Run();
