# Agentes

## Git

Siga o GitHub Flow. Não commite na `main`. Antes de começar, busque o remoto e atualize a `main` local. Crie a branch a partir dessa `main`. Faça commit, envie a branch e abra o pull request. Espere os checks do pull request e faça o merge na `main`. Depois do merge, atualize a `main` local e apague a branch local e a remota.

## Rotas

Toda rota precisa de um teste E2E. O teste chama o servidor HTTP levantado em `test/global-setup.ts` e consulta o Postgres de desenvolvimento. Sem mock do servidor e sem mock do banco.

Na máquina local as credenciais saem de `.env.development`. No CI elas vêm das variáveis `POSTGRES_*`.
