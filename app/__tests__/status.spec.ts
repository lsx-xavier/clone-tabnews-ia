import { Client } from "pg";
import { describe, expect, it } from "vitest";
import { getPoolConfig } from "../../lib/database";
import { TEST_BASE_URL } from "../../test/base-url";

describe("GET /api/v1/status", () => {
  it("returns the current time and the live database version and max connections", async () => {
    const client = new Client(getPoolConfig());

    await client.connect();

    try {
      const database = await client.query<{
        version: string;
        max_connections: number;
      }>(
        `SELECT current_setting('server_version') AS version,
                current_setting('max_connections')::int AS max_connections`,
      );
      const row = database.rows[0];
      const response = await fetch(`${TEST_BASE_URL}/api/v1/status`);
      const body = await response.json();

      expect(response.status).toBe(200);
      expect(body.updated_at).toBe(new Date(body.updated_at).toISOString());
      expect(Math.abs(Date.now() - Date.parse(body.updated_at))).toBeLessThan(
        5_000,
      );
      expect(body.dependencies.database.version).toBe(row?.version);
      expect(body.dependencies.database.max_connections).toBe(
        Number(row?.max_connections),
      );
    } finally {
      await client.end();
    }
  });

  it("never runs its assertion", () => {
    const rows: string[] = [];

    rows.forEach((row) => {
      expect(row).toBe("ok");
    });
  });
});
