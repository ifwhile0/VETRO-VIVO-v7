# VetroVivo Backend (C# Minimal API)

Este é um backend simples em C# (ASP.NET Core minimal API) para fins acadêmicos. Ele se conecta a um banco PostgreSQL usando o schema fornecido em `schema_ecommerce_datascience.sql`.

Pré-requisitos:
- .NET 7 SDK instalado
- PostgreSQL (local ou remoto)

Como usar:

1. Crie o banco e rode o schema SQL (arquivo `schema_ecommerce_datascience.sql` na raiz do projeto). Por exemplo, no terminal psql:

```powershell
psql -h localhost -U postgres -d vetrovivo -f schema_ecommerce_datascience.sql
```

2. Ajuste a string de conexão em `appsettings.json` dentro da pasta `backend`.

3. Restaurar pacotes e executar:

```powershell
cd backend
dotnet restore
dotnet run
```

API endpoints úteis:
- `GET /api/health` — verifica se o serviço está online
- `GET /api/products` — lista produtos
- `GET /api/products/{id}` — obtém produto
- `POST /api/products` — cria produto (campos mínimos)
- `GET /api/customers` — lista clientes
- `GET /api/customers/{id}` — obtém cliente
- `GET /api/orders` — lista pedidos
- `GET /api/orders/{id}` — obtém detalhes do pedido

Notas:
- Este backend é intencionalmente simples (focado em leitura) e usa Dapper para consultas leves.
- Execute o arquivo SQL antes de usar a API para popular o esquema.
