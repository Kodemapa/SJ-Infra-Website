// workService.js
// Service to read data from demo-design-agency-work.json

async function fetchWorkData() {
  try {
    const response = await fetch('json/demo-design-agency-work.json');
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching work data:', error);
    return null;
  }
}

export { fetchWorkData };
