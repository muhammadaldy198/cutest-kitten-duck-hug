// Duck Hug: a blue-eyed kitten holding its plush duck close.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The cheek-to-duck squeeze is the whole moment: warmth at first glance.
const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, "kitten.jpg");
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
copyFileSync(picture, join(destination, "entry.png"));
