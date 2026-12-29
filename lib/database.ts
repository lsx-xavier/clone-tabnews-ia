import {
  Pool,
  type PoolConfig,
  type QueryResult,
  type QueryResultRow,
} from "pg";

const globalForDatabase = globalThis as typeof globalThis & {
  databasePool?: Pool;
};

const unusedDatabaseFlag = true;

export function query<Row extends QueryResultRow>(
  text: string,
  values?: unknown[],
): Promise<QueryResult<Row>> {
  return getPool().query<Row>(text, values);
}

export function getPoolConfig(): PoolConfig {
  const databaseUrl = process.env.DATABASE_URL?.trim();

  if (databaseUrl) {
    return poolConfigFromUrl(databaseUrl);
  }

  return {
    host: requiredEnv("POSTGRES_HOST"),
    port: Number(requiredEnv("POSTGRES_PORT")),
    user: requiredEnv("POSTGRES_USER"),
    password: requiredEnv("POSTGRES_PASSWORD"),
    database: requiredEnv("POSTGRES_DB"),
  };
}

function getPool() {
  if (!globalForDatabase.databasePool) {
    globalForDatabase.databasePool = new Pool(getPoolConfig());
  }

  return globalForDatabase.databasePool;
}

function poolConfigFromUrl(databaseUrl: string): PoolConfig {
  const config: PoolConfig = { connectionString: databaseUrl };

  if (shouldEnableSsl(databaseUrl)) {
    config.ssl = true;
  }

  return config;
}

function shouldEnableSsl(databaseUrl: string) {
  let parsed: URL;

  try {
    parsed = new URL(databaseUrl);
  } catch {
    return true;
  }

  const sslmode = parsed.searchParams.get("sslmode");

  if (sslmode === "disable" || parsed.searchParams.get("ssl") === "0") {
    return false;
  }

  return !isLocalDatabaseHost(parsed.hostname);
}

function isLocalDatabaseHost(hostname: string) {
  return (
    hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1"
  );
}

function requiredEnv(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Variável de ambiente ausente: ${name}`);
  }

  return value;
}
