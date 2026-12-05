import { mkdirSync, writeFileSync } from "node:fs";

// Clauses of the entry line. The line is kept as plain data so the
// wording lives in one place and the assembly rule stays separate.
const CLAUSES: string[] = [
  "The cookie banner hid 'Reject all' behind four clicks,",
  "then thanked me for my enthusiasm.",
];

// The single-space separator between clauses, named so the join
// rule is explicit and changeable in one place.
const JOIN_SEPARATOR = " ";

// One pass over the clauses: trim each, skip empties, join the rest
// with single spaces, then add a full stop if the line lacks one.
function buildLine(clauses: string[]): string {
  const kept: string[] = [];
  for (const clause of clauses) {
    const trimmed = clause.trim();
    if (trimmed.length > 0) {
      kept.push(trimmed);
    }
  }
  const joined = kept.join(JOIN_SEPARATOR);
  return joined.endsWith(".") ? joined : `${joined}.`;
}

function entryLine(): string {
  return buildLine(CLAUSES);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryLine(), "utf8");
