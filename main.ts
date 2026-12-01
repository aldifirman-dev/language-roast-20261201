// make.fun One-Line Language Roast competition entry.
const entry = 'In JavaScript, 0 == "" is true; apparently the empty string brought exact change.';

if (entry.trim().length === 0 || entry.length < 1 || entry.length > 160) {
  throw new Error(`Entry must be 1-160 characters and not whitespace-only (received ${entry.length}).`);
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const { mkdir, writeFile } = require("node:fs/promises");
const { join } = require("node:path");

async function main() {
  await mkdir(outputDirectory, { recursive: true });
  await writeFile(join(outputDirectory, "entry.txt"), entry, "utf8");
}

main().catch((error) => {
  throw error;
});
