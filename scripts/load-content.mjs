// Loads assets/js/content.js (a browser script) into Node.
import { readFile } from "node:fs/promises";
import vm from "node:vm";

export async function loadContent(file = "assets/js/content.js") {
  const code = await readFile(file, "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: file });
  if (!sandbox.window.PORTFOLIO) throw new Error(`${file} did not define window.PORTFOLIO`);
  return sandbox.window.PORTFOLIO;
}
