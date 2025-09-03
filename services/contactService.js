// contactService.js
// Service to fetch and provide data for contact.html from JSON

export async function getContactData() {
  const response = await fetch('json/contact.json');
  if (!response.ok) throw new Error('Failed to load contact.json');
  return await response.json();
}
