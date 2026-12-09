import fs from "fs";

// Best Excuse Wins: funniest excuse for missing a deadline, one sentence, 140 max.
// Revision: shorter setup, the mechanism itself is the excuse.
const line =
  "I finished it, saved it as final_final2, and now neither of us can tell which copy was the real one.";

process.umask(0o022);
const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = outDir + "/entry.txt";
fs.writeFileSync(outFile, line + "\n", "utf8");
fs.chmodSync(outFile, 0o644);
