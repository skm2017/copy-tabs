export function formatUrls(tabs) {
  return tabs.map(t => t.url).join('\n');
}

export function formatTitles(tabs) {
  return tabs
    .map(t => `${t.title} - ${t.url}`)
    .join('\n');
}

export function formatMarkdown(tabs) {
  return tabs
    .map(t => `- [${t.title}](${t.url})`)
    .join('\n');
}
