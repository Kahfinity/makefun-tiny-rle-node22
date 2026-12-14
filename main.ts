import fs from "node:fs";
import path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const files = fs.readdirSync(inputDir).filter((f) => f.endsWith(".in"));
for (const file of files) {
  const raw = fs.readFileSync(path.join(inputDir, file), "utf8");
  const lines = raw.trimEnd().split("\n");
  const t = Number(lines[0]);
  const outLines: string[] = [];

  for (let i = 1; i <= t; i++) {
    const line = lines[i];
    let encoded = "";
    let runStart = 0;
    for (let j = 1; j <= line.length; j++) {
      if (j === line.length || line[j] !== line[runStart]) {
        encoded += `${j - runStart}${line[runStart]}`;
        runStart = j;
      }
    }
    outLines.push(encoded);
  }

  const outFile = file.replace(/\.in$/, ".out");
  fs.writeFileSync(path.join(outputDir, outFile), outLines.join("\n") + "\n");
}
