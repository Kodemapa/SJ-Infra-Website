// indexService.js
// Service to fetch and provide data for index.html from JSON

export async function fetchIndexMainContent() {
  const response = await fetch('json/index.json');
  if (!response.ok) throw new Error('Failed to load index.json');
  const data = await response.json();
  return data.mainContent;
}
