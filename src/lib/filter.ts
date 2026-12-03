export function matchesProject(text: string, query: string, category: string, selected: string) {
  return (!selected || selected === category) && query.trim().toLowerCase().split(/\s+/).every((word) => text.toLowerCase().includes(word));
}
