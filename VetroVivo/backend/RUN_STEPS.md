# Instruções: Executar o backend (passo a passo)

Este arquivo descreve, de forma direta, os passos mínimos para executar o backend C# localmente usando o schema `schema_ecommerce_datascience.sql`.

1) Pré-requisitos
- .NET 7 SDK instalado (verifique com `dotnet --info`).
- PostgreSQL instalado e em execução.

2) Criar o banco e importar o schema
- (Opcional) criar o banco `vetrovivo`:

```powershell
psql -h localhost -U postgres -c "CREATE DATABASE vetrovivo;"
```

- Importar o schema (execute a partir da raiz do workspace onde está `schema_ecommerce_datascience.sql`):

```powershell
psql -h localhost -U postgres -d vetrovivo -f schema_ecommerce_datascience.sql
```

- Se o script exigir extensões (ex.: `uuid-ossp`), execute como superuser:

```powershell
psql -h localhost -U postgres -d vetrovivo -c "CREATE EXTENSION IF NOT EXISTS \"uuid-ossp\";"
```

3) Configurar a conexão
- Abra `backend/appsettings.json` e ajuste a string `DefaultConnection` para refletir host, porta, database, usuário e senha do seu PostgreSQL.

Exemplo:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=vetrovivo;Username=postgres;Password=postgres"
  }
}
```

4) Restaurar pacotes e executar a API

```powershell
cd backend
dotnet restore
dotnet run
```

- O `dotnet run` exibirá as URLs onde o serviço está disponível (ex.: `http://localhost:5000`).

5) Testar rapidamente

```powershell
# saúde
curl http://localhost:5000/api/health

# listar produtos
curl http://localhost:5000/api/products
```

6) Solução de problemas comuns
- Conexão recusada: verifique se PostgreSQL está em execução e as credenciais em `appsettings.json`.
- Erros ao importar schema: execute como superuser para criar extensões.
- Timeouts/erros de permissão: verifique firewall e configuração de `pg_hba.conf`.

7) Próximos passos sugeridos (opcionais)
- Criar `docker-compose` com PostgreSQL para ambiente reprodutível.
- Adicionar `launchSettings.json` e configuração de debug para VS Code.
- Implementar autenticação JWT para endpoints protegidos.

---
Arquivo criado automaticamente pelo assistente. Abra-o em `backend/RUN_STEPS.md` para copiar/editar.
