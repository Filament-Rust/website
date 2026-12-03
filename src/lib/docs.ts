export function filterLines(markdown: string, query: string): string {
  const needle = query.trim().toLowerCase();
  if (!needle) return markdown;
  return markdown
    .split('\n')
    .filter((line) => line.toLowerCase().includes(needle))
    .join('\n');
}
