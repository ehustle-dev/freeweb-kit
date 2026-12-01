import { cpSync, mkdirSync, existsSync, rmSync, readdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "fonts");
mkdirSync(out, { recursive: true });

/**
 * Only the weights used by public/fonts/*.css
 * Patterns match @fontsource files/ filenames.
 */
const packs = [
  {
    pkg: "@fontsource/libre-baskerville",
    dir: "libre-baskerville",
    files: [
      "libre-baskerville-latin-400-normal.woff2",
      "libre-baskerville-latin-700-normal.woff2",
    ],
  },
  {
    pkg: "@fontsource/source-serif-4",
    dir: "source-serif-4",
    files: [
      "source-serif-4-latin-400-normal.woff2",
      "source-serif-4-latin-600-normal.woff2",
    ],
  },
  {
    pkg: "@fontsource/outfit",
    dir: "outfit",
    files: ["outfit-latin-700-normal.woff2", "outfit-latin-400-normal.woff2"],
  },
  {
    pkg: "@fontsource/dm-sans",
    dir: "dm-sans",
    files: ["dm-sans-latin-400-normal.woff2", "dm-sans-latin-500-normal.woff2"],
  },
  {
    pkg: "@fontsource/roboto-slab",
    dir: "roboto-slab",
    files: [
      "roboto-slab-latin-700-normal.woff2",
      "roboto-slab-latin-400-normal.woff2",
    ],
  },
  {
    pkg: "@fontsource/source-sans-3",
    dir: "source-sans-3",
    files: [
      "source-sans-3-latin-400-normal.woff2",
      "source-sans-3-latin-600-normal.woff2",
    ],
  },
  {
    pkg: "@fontsource/pacifico",
    dir: "pacifico",
    files: ["pacifico-latin-400-normal.woff2"],
  },
  {
    pkg: "@fontsource/lora",
    dir: "lora",
    files: ["lora-latin-400-normal.woff2", "lora-latin-600-normal.woff2"],
  },
  {
    pkg: "@fontsource/lilita-one",
    dir: "lilita-one",
    files: ["lilita-one-latin-400-normal.woff2"],
  },
  {
    pkg: "@fontsource/nunito",
    dir: "nunito",
    files: ["nunito-latin-400-normal.woff2", "nunito-latin-700-normal.woff2"],
  },
  {
    pkg: "@fontsource/cormorant-garamond",
    dir: "cormorant-garamond",
    files: [
      "cormorant-garamond-latin-600-normal.woff2",
      "cormorant-garamond-latin-700-normal.woff2",
    ],
  },
  {
    pkg: "@fontsource/mulish",
    dir: "mulish",
    files: ["mulish-latin-400-normal.woff2", "mulish-latin-600-normal.woff2"],
  },
];

function findFile(pkgRoot, filename) {
  const direct = join(pkgRoot, "files", filename);
  if (existsSync(direct)) return direct;
  const stack = [pkgRoot];
  while (stack.length) {
    const dir = stack.pop();
    for (const name of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, name.name);
      if (name.isDirectory()) stack.push(p);
      else if (name.name === filename) return p;
    }
  }
  return null;
}

for (const { pkg, dir, files } of packs) {
  const src = join(root, "node_modules", pkg);
  if (!existsSync(src)) {
    console.warn(`Missing ${pkg}`);
    continue;
  }
  const destDir = join(out, dir);
  if (existsSync(destDir)) rmSync(destDir, { recursive: true });
  mkdirSync(destDir, { recursive: true });
  for (const file of files) {
    const found = findFile(src, file);
    if (!found) {
      console.warn(`  missing file ${file}`);
      continue;
    }
    cpSync(found, join(destDir, file));
  }
  console.log(`Copied fonts: ${dir}`);
}
