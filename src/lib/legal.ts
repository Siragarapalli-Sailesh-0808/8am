import { readFile } from "node:fs/promises";
import path from "node:path";

export async function loadLegalMarkdown(
  filename: "privacy-policy.md" | "terms.md",
) {
  return readFile(path.join(process.cwd(), "src/content", filename), "utf8");
}
