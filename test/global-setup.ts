import "./load-development-env";
import { spawn, type ChildProcess } from "node:child_process";
import { once } from "node:events";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { TEST_BASE_URL, TEST_PORT } from "./base-url";

const SERVER_READY_TIMEOUT_MS = 30_000;
const STOP_TIMEOUT_MS = 5_000;

export default async function setup() {
  const nextBin = path.join(process.cwd(), "node_modules/next/dist/bin/next");
  const server = spawn(
    process.execPath,
    [nextBin, "start", "--hostname", "127.0.0.1", "--port", String(TEST_PORT)],
    {
      // Grupo próprio para o teardown matar o Next junto com o processo filho.
      detached: true,
      stdio: "inherit",
      cwd: process.cwd(),
    },
  );

  process.on("exit", () => {
    signal(server, "SIGTERM");
  });

  try {
    await waitForServer(server, TEST_BASE_URL);
  } catch (error) {
    await stopServer(server);
    throw error;
  }

  return async function teardown() {
    await stopServer(server);
  };
}

async function waitForServer(server: ChildProcess, url: string) {
  const deadline = Date.now() + SERVER_READY_TIMEOUT_MS;
  let lastError: unknown;

  while (Date.now() < deadline) {
    if (server.exitCode !== null || server.signalCode !== null) {
      throw new Error(`O servidor encerrou antes de responder em ${url}`, {
        cause: lastError,
      });
    }

    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(2_000),
      });
      await response.body?.cancel();
      return;
    } catch (error) {
      lastError = error;
      await delay(200);
    }
  }

  throw new Error(`O servidor não respondeu em ${url}`, { cause: lastError });
}

async function stopServer(server: ChildProcess) {
  if (server.exitCode !== null || server.signalCode !== null) {
    return;
  }

  signal(server, "SIGTERM");
  await waitForExit(server, STOP_TIMEOUT_MS);

  if (server.exitCode === null && server.signalCode === null) {
    signal(server, "SIGKILL");
    await waitForExit(server, 2_000);
  }
}

function waitForExit(server: ChildProcess, timeoutMs: number) {
  if (server.exitCode !== null || server.signalCode !== null) {
    return Promise.resolve();
  }

  return Promise.race([
    once(server, "exit").then(() => undefined),
    delay(timeoutMs),
  ]);
}

function signal(server: ChildProcess, name: NodeJS.Signals) {
  if (server.exitCode !== null || server.signalCode !== null) {
    return;
  }

  const pid = server.pid;
  if (!pid) {
    return;
  }

  try {
    process.kill(-pid, name);
  } catch (error) {
    if (isErrno(error, "ESRCH")) {
      return;
    }

    try {
      server.kill(name);
    } catch (killError) {
      if (!isErrno(killError, "ESRCH")) {
        throw killError;
      }
    }
  }
}

function isErrno(error: unknown, code: string) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === code
  );
}
