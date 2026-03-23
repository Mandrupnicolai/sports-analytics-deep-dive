export function downloadCsv(filename: string, rows: Array<Record<string, string>>) {
  const headers = Array.from(new Set(rows.flatMap((r) => Object.keys(r))));
  const escape = (v: string) => `"${String(v).replaceAll("\"", "\"\"")}"`;
  const lines = [headers.map(escape).join(",")].concat(
    rows.map((r) => headers.map((h) => escape(r[h] ?? "")).join(","))
  );

  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

