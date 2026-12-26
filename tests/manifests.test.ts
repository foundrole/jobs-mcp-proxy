import { readFileSync } from "node:fs";

import { describe, expect, test } from "bun:test";

const manifests = [
  ...new Bun.Glob("**/*.json").scanSync({ cwd: process.cwd(), dot: true }),
].filter(
  (file) =>
    file !== "package.json" &&
    !/(^|\/)(node_modules|dist|coverage|\.worktrees)\//.test(file) &&
    !file.startsWith("microsoft-certification/") &&
    file !== ".claude/settings.local.json"
);

const objectsIn = (value: unknown): object[] => {
  if (typeof value !== "object" || value === null) {
    return [];
  }
  const nested = Object.values(value).flatMap(objectsIn);
  return Array.isArray(value) ? nested : [value, ...nested];
};

describe("JSON manifests", () => {
  test("covers the published manifests", () => {
    expect(manifests).toContain("server.json");
    expect(manifests).toContain(".claude-plugin/plugin.json");
  });

  test.each(manifests)("%s is written in the canonical form", (file) => {
    const text = readFileSync(file, "utf8");
    const keys = objectsIn(JSON.parse(text)).map((item) => Object.keys(item));
    const linesWithKey = text.match(/^[\s[{]*"(?:[^"\\]|\\.)*"\s*:/gm) ?? [];

    expect(keys).toEqual(keys.map((names) => names.toSorted()));
    expect(linesWithKey).toHaveLength(keys.flat().length);
    expect(text).not.toMatch(/\\u|\\\//);
  });
});
