// simpleService.js
// Service to fetch and provide data for simple.html from JSON

export async function getSimpleData() {
  const response = await fetch('json/simple.json');
  if (!response.ok) throw new Error('Failed to load simple.json');
  return await response.json();
}
