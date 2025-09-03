// headerService.js
// Fetches header data from JSON for use in shared header component
export async function getHeaderData() {
  const response = await fetch('json/header.json');
  if (!response.ok) throw new Error('Failed to fetch header data');
  return await response.json();
}
