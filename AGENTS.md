# Agentes

## Git

Siga o GitHub Flow. Toda mudança parte da `main` atualizada: busque o remoto e atualize a `main` local antes de criar a branch. Abra um pull request e faça o merge na `main`. Depois do merge, apague a branch local e a remota.

## Rotas

Toda rota precisa de um teste E2E. O teste chama o servidor HTTP levantado em `test/global-setup.ts` e consulta o Postgres de desenvolvimento. Sem mock do servidor e sem mock do banco.

Na máquina local as credenciais saem de `.env.development`. No CI elas vêm das variáveis `POSTGRES_*`.
