// aboutAlpine.js
// Alpine.js component to fetch and bind about page data

// This script assumes it will be included in the about HTML page
// and that an API endpoint or server-side route is available to serve the about data.
// If running in a static environment, you can fetch the JSON directly.

document.addEventListener('alpine:init', () => {
    Alpine.data('aboutPage', () => ({
        aboutData: null,
        async init() {
            try {
                // Fetch from a local endpoint or static JSON file
                const response = await fetch('json/demo-design-agency-about.json');
                this.aboutData = await response.json();
            } catch (e) {
                console.error('Failed to load about data:', e);
            }
        }
    }));
});
