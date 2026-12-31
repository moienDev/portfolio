import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

// Reuses the single `/portfolio`-based build so it also works on a host that
// serves the `dist/` output at its root: every `/portfolio/...` URL resolves
// against `dist/portfolio/...`, while `/` keeps serving `dist/index.html`.
const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const target = join(dist, "portfolio");

await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });

const entries = await readdir(dist, { withFileTypes: true });

for (const entry of entries) {
  if (entry.name === "portfolio") continue;
  await cp(join(dist, entry.name), join(target, entry.name), {
    recursive: true,
  });
}

console.log("nest-dist: mirrored dist/ into dist/portfolio/ for root hosts");

