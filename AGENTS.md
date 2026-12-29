# Agentes

## Rotas

Toda rota precisa de um teste E2E. O teste chama o servidor HTTP levantado em `test/global-setup.ts` e consulta o Postgres de desenvolvimento. Sem mock do servidor e sem mock do banco.

Na máquina local as credenciais saem de `.env.development`. No CI elas vêm das variáveis `POSTGRES_*`.
