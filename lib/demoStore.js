import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { randomUUID } from "node:crypto";
import { mkdir, writeFile, readFile, readdir, unlink } from "node:fs/promises";
import path from "node:path";

const execFileAsync = promisify(execFile);

export const MAX_DEMO_BYTES = 1024 * 1024 * 1024; // 1 GB
const DATA_DIR = path.join(process.cwd(), "data", "demos");
const PYTHON = process.env.PYTHON_BIN || "python3";
const PARSER = path.join(process.cwd(), "parser", "parse_demo.py");

// CS2 demo files start with this 8-byte signature (CS:GO used HL2DEMO).
const DEMO_MAGIC = Buffer.from("PBDEMS2\0", "binary");

export function validateDemoFile(file) {
  if (!file || typeof file.name !== "string") {
    return { code: "NO_FILE", message: "No file was received." };
  }
  if (!file.name.toLowerCase().endsWith(".dem")) {
    return { code: "BAD_EXTENSION", message: "Only .dem files are accepted." };
  }
  if (file.size === 0) {
    return { code: "EMPTY_FILE", message: "The file is empty." };
  }
  if (file.size > MAX_DEMO_BYTES) {
    return { code: "TOO_LARGE", message: "Demo files must be 1 GB or smaller." };
  }
  return null;
}

export async function saveAndParseDemo(file) {
  const bytes = Buffer.from(await file.arrayBuffer());
  if (!bytes.subarray(0, DEMO_MAGIC.length).equals(DEMO_MAGIC)) {
    return { error: { code: "INVALID_DEMO", message: "This does not look like a CS2 demo file." } };
  }

  await mkdir(DATA_DIR, { recursive: true });
  const id = randomUUID();
  const demoPath = path.join(DATA_DIR, `${id}.dem`);
  await writeFile(demoPath, bytes);

  try {
    const { stdout } = await execFileAsync(PYTHON, [PARSER, demoPath], {
      timeout: 10 * 60 * 1000,
      maxBuffer: 64 * 1024 * 1024,
    });
    const analysis = { id, filename: file.name, uploadedAt: new Date().toISOString(), ...JSON.parse(stdout) };
    await writeFile(path.join(DATA_DIR, `${id}.json`), JSON.stringify(analysis));
    return { analysis };
  } catch (err) {
    let detail = null;
    try { detail = JSON.parse(err.stderr || ""); } catch { /* not JSON */ }
    return {
      error: {
        code: detail?.error || "PARSER_ERROR",
        message: detail?.message || "The parser failed on this file.",
      },
    };
  } finally {
    // Raw demo is removed after parsing; only the derived statistics are kept.
    await unlink(demoPath).catch(() => {});
  }
}

export async function listDemos() {
  await mkdir(DATA_DIR, { recursive: true });
  const files = (await readdir(DATA_DIR)).filter((f) => f.endsWith(".json"));
  const demos = await Promise.all(
    files.map(async (f) => {
      const data = JSON.parse(await readFile(path.join(DATA_DIR, f), "utf8"));
      return { id: data.id, filename: data.filename, map: data.map, uploadedAt: data.uploadedAt, rounds_played: data.rounds_played };
    })
  );
  return demos.sort((a, b) => (a.uploadedAt < b.uploadedAt ? 1 : -1));
}

export async function getDemo(id) {
  if (!/^[0-9a-f-]{36}$/.test(id)) return null;
  try {
    return JSON.parse(await readFile(path.join(DATA_DIR, `${id}.json`), "utf8"));
  } catch {
    return null;
  }
}
