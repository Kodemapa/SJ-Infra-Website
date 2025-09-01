// agencyService.js
// Service to fetch data for the main agency (demo-design-agency.html) page

export async function fetchAgencyData() {
  const response = await fetch('json/demo-design-agency.json');
  if (!response.ok) {
    throw new Error('Failed to fetch agency data');
  }
  return await response.json();
}
