// demoSingleProjectService.js
// Service to read data from demo-design-agency-single-project-simple.json

async function fetchSingleProjectData() {
  try {
    const response = await fetch('json/demo-design-agency-single-project-simple.json');
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching single project data:', error);
    return null;
  }
}

export { fetchSingleProjectData };
