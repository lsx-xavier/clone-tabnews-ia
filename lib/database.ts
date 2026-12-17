import { Pool, type QueryResult, type QueryResultRow } from "pg";

const globalForDatabase = globalThis as typeof globalThis & {
  databasePool?: Pool;
};

export function query<Row extends QueryResultRow>(
  text: string,
  values?: unknown[],
): Promise<QueryResult<Row>> {
  return getPool().query<Row>(text, values);
}

function getPool() {
  if (!globalForDatabase.databasePool) {
    globalForDatabase.databasePool = new Pool({
      host: requiredEnv("POSTGRES_HOST"),
      port: Number(requiredEnv("POSTGRES_PORT")),
      user: requiredEnv("POSTGRES_USER"),
      password: requiredEnv("POSTGRES_PASSWORD"),
      database: requiredEnv("POSTGRES_DB"),
    });
  }

  return globalForDatabase.databasePool;
}

function requiredEnv(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Variável de ambiente ausente: ${name}`);
  }

  return value;
}
