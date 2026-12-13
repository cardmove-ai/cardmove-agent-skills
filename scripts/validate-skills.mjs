import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skillsDir = path.join(root, "skills");
const expectedTools = new Set([
  "calculate_bazi_pillars",
  "calculate_qimen_dunjia",
  "lookup_iching_hexagram",
  "get_chinese_almanac",
  "verify_bazi_test_vectors",
]);

const dirs = fs.readdirSync(skillsDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
let errors = 0;

if (dirs.length < 5) {
  console.error(`FAIL: expected at least 5 skills, found ${dirs.length}`);
  process.exit(1);
}

for (const dir of dirs) {
  const file = path.join(skillsDir, dir, "SKILL.md");
  if (!fs.existsSync(file)) {
    console.error(`FAIL: missing SKILL.md in skills/${dir}`);
    errors++;
    continue;
  }
  const content = fs.readFileSync(file, "utf8");
  const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) {
    console.error(`FAIL: missing YAML frontmatter in skills/${dir}/SKILL.md`);
    errors++;
    continue;
  }
  const nameMatch = fm[1].match(/^name:\s*(.+)$/m);
  const descMatch = fm[1].match(/^description:\s*(.+)$/m);
  if (!nameMatch || nameMatch[1].trim() !== dir) {
    console.error(`FAIL: frontmatter name mismatch in skills/${dir}/SKILL.md`);
    errors++;
  }
  if (!descMatch || descMatch[1].trim().length < 40) {
    console.error(`FAIL: frontmatter description too short in skills/${dir}/SKILL.md`);
    errors++;
  }
  const mentionedTools = [...content.matchAll(/`([a-z_]+)`/g)].map((m) => m[1]).filter((t) => expectedTools.has(t));
  console.log(`PASS | skills/${dir}/SKILL.md | mcpTools=[${[...new Set(mentionedTools)].join(", ")}]`);
}

if (errors > 0) process.exit(1);
console.log(`\nValidated ${dirs.length} Agent Skills (0 errors).`);
