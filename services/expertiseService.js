// expertiseService.js
// Service to fetch and provide data for expertise.html from JSON

export async function getExpertiseData() {
  const response = await fetch('json/expertise.json');
  if (!response.ok) throw new Error('Failed to load expertise.json');
  return await response.json();
}
