// workService.js
// Service to fetch and provide data for work.html from JSON

export async function getWorkData() {
  const response = await fetch('json/work.json');
  if (!response.ok) throw new Error('Failed to load work.json');
  return await response.json();
}
