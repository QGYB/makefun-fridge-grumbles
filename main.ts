import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CODE_POINTS = 139;

const LINE =
  "I've kept that wedding cake slice alive since 2017. The marriage died in 2019. One of us commits.";

// LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR
const LINE_BREAKS = new Set([0x0a, 0x0b, 0x0c, 0x0d, 0x85, 0x2028, 0x2029]);

function validate(line: string): string {
  const codePoints = Array.from(line, (ch) => ch.codePointAt(0) as number);
  if (codePoints.length === 0) {
    throw new Error("Entry line is empty.");
  }
  if (codePoints.some((cp) => LINE_BREAKS.has(cp))) {
    throw new Error("Entry line must be a single line with no line breaks.");
  }
  if (codePoints.length > MAX_CODE_POINTS) {
    throw new Error(
      `Entry line is ${codePoints.length} code points; the limit is ${MAX_CODE_POINTS}.`,
    );
  }
  return line;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry = validate(LINE);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, { encoding: "utf8" });
