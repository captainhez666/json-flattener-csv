// Fastest Nested JSON Flattener to Dotted CSV.
// Reads one JSON object from stdin, emits dotted-path CSV rows sorted
// lexicographically by full path. Empty object/array emit `path,` plus a
// `path.__empty__,` marker row. CSV-escapes fields containing , " or \n.
const chunks: Buffer[] = [];
process.stdin.on("data", (c: Buffer) => chunks.push(c));
process.stdin.on("end", () => {
  const root = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  const rows: Array<[string, string]> = [];
  const walk = (v: unknown, path: string): void => {
    if (v !== null && typeof v === "object") {
      const entries = Array.isArray(v)
        ? v.map((x, i) => [String(i), x] as [string, unknown])
        : Object.entries(v as Record<string, unknown>);
      if (entries.length === 0) {
        rows.push([path, ""]);
        rows.push([path ? path + ".__empty__" : "__empty__", ""]);
        return;
      }
      for (const [k, x] of entries) walk(x, path ? path + "." + k : k);
      return;
    }
    rows.push([path, v === null ? "" : String(v)]);
  };
  walk(root, "");
  rows.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  const esc = (s: string) =>
    /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  process.stdout.write(rows.map(([p, v]) => esc(p) + "," + esc(v)).join("\n") + "\n");
});
