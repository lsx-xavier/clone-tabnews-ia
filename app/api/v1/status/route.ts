import { NextResponse } from "next/server";
import { query } from "@/lib/database";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type DatabaseStatusRow = {
  version: string;
  max_connections: number;
};

export async function GET() {
  const result = await query<DatabaseStatusRow>(
    `SELECT current_setting('server_version') AS version,
            current_setting('max_connections')::int AS max_connections`,
  );
  const database = result.rows[0];

  if (!database) {
    throw new Error("Postgres não retornou o status");
  }

  return NextResponse.json({
    updated_at: new Date().toISOString(),
    dependencies: {
      database: {
        version: database.version,
        max_connections: Number(database.max_connections),
      },
    },
  });
}
