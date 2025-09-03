// aboutService.js
// Service to fetch and provide data for about.html from JSON

export async function getAboutData() {
  const response = await fetch('json/about.json');
  if (!response.ok) throw new Error('Failed to load about.json');
  return await response.json();
}
