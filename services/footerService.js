// footerService.js
// Fetches footer data from JSON for use in shared footer component
export async function getFooterData() {
  const response = await fetch('json/footer.json');
  if (!response.ok) throw new Error('Failed to fetch footer data');
  return await response.json();
}
