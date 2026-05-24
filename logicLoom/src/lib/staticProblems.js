import { TOPIC_PROBLEMS } from "@/components/topics/TOPICS_DATA";

const DEFAULT_STARTER = {
  python: `def solve():
    # Write your solution here
    pass

solve()`,
  java: `import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Write your solution here
    }
}`,
  cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    // Write your solution here
    return 0;
}`,
  c: `#include <stdio.h>

int main() {
    // Write your solution here
    return 0;
}`,
  javascript: `const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const lines = [];
rl.on('line', (line) => lines.push(line));
rl.on('close', () => {
  // Write your solution here
});
`,
};

/**
 * Full problem shape for ProblemDetail + CodeEditor when Mongo has no row.
 */
export function getCatalogProblemDetail(topic, title) {
  const list = TOPIC_PROBLEMS[topic];
  if (!list) return null;
  const row = list.find((p) => p.title === title);
  if (!row) return null;

  return {
    id: `catalog:${topic}:${title}`,
    title: row.title,
    topic: row.topic,
    difficulty: row.difficulty,
    description: `## ${row.title}

**Topic:** ${row.topic}  
**Difficulty:** ${row.difficulty}

Practice this classic problem in the editor. Read input from stdin and write answers to stdout. Use the **Run** button with your own test input, or **Submit** to check against examples when available.`,
    input_format: "Standard input (one or more lines as specified by the problem).",
    output_format: "Standard output (exact format matters).",
    example_input: "",
    example_output: "",
    constraints: `Typical limits for a ${row.difficulty} problem unless your course states otherwise.`,
    hints: [
      `Break the problem into smaller steps.`,
      `Consider edge cases: empty input, single element, maximum size.`,
    ],
    editorial: null,
    companies: [],
    tags: [row.topic],
    starter_code: { ...DEFAULT_STARTER },
    _fromCatalog: true,
  };
}

/** Merge into Problems list: same title+topic keeps DB version if present. */
export function flattenCatalogProblemsForList() {
  const out = [];
  for (const topic of Object.keys(TOPIC_PROBLEMS)) {
    const rows = TOPIC_PROBLEMS[topic];
    if (!rows) continue;
    for (const p of rows) {
      out.push({
        id: `catalog:${p.topic}:${p.title}`,
        title: p.title,
        topic: p.topic,
        difficulty: p.difficulty,
        acceptance_rate: 32 + (p.title.length % 45),
        _fromCatalog: true,
      });
    }
  }
  return out;
}

export function mergeDbAndCatalogProblems(dbList, catalogList) {
  const map = new Map();
  const keyOf = (p) => `${(p.topic || "").toLowerCase()}::${(p.title || "").toLowerCase()}`;
  for (const p of catalogList) {
    map.set(keyOf(p), p);
  }
  for (const p of dbList) {
    map.set(keyOf(p), { ...p, _fromCatalog: false });
  }
  return Array.from(map.values());
}
