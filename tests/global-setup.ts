import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import type { TestProject } from "vitest/node";

const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");
const SERVER_TIMEOUT_MS = 30_000;

// Pede uma porta livre ao sistema, para não conflitar com `npm run dev`.
function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address() as { port: number };
      server.close(() => resolve(port));
    });
  });
}

async function waitUntilReady(url: string, server: ChildProcess) {
  const deadline = Date.now() + SERVER_TIMEOUT_MS;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(
        `O servidor encerrou antes de ficar pronto (código ${server.exitCode}).`,
      );
    }
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Ainda subindo: tenta de novo.
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`O servidor não respondeu em ${SERVER_TIMEOUT_MS / 1000}s.`);
}

// Derruba o servidor e espera ele terminar de verdade.
function stop(server: ChildProcess): Promise<void> {
  return new Promise((resolve) => {
    if (server.exitCode !== null || server.pid === undefined) return resolve();
    server.once("exit", () => resolve());
    // Sinaliza o grupo inteiro (processo detached), não só o processo principal.
    try {
      process.kill(-server.pid, "SIGTERM");
    } catch {
      resolve();
    }
    setTimeout(() => {
      try {
        if (server.pid !== undefined) process.kill(-server.pid, "SIGKILL");
      } catch {
        // Já terminou.
      }
      resolve();
    }, 5_000).unref();
  });
}

export default async function setup(project: TestProject) {
  console.log("\n> Build de produção (next build)...");
  const build = spawnSync(process.execPath, [nextBin, "build"], {
    stdio: "inherit",
  });
  if (build.status !== 0) {
    throw new Error("O `next build` falhou; os testes não foram executados.");
  }

  const port = await freePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  console.log(`> Subindo o servidor em ${baseUrl}`);

  const server = spawn(
    process.execPath,
    [nextBin, "start", "-p", String(port), "-H", "127.0.0.1"],
    { stdio: "ignore", detached: true },
  );

  try {
    await waitUntilReady(baseUrl, server);
  } catch (error) {
    await stop(server);
    throw error;
  }

  project.provide("baseUrl", baseUrl);

  return async function teardown() {
    console.log("\n> Desligando o servidor...");
    await stop(server);
    console.log("> Servidor desligado.");
  };
}

declare module "vitest" {
  export interface ProvidedContext {
    baseUrl: string;
  }
}
