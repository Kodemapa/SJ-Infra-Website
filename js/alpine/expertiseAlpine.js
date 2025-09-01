// expertiseAlpine.js
// Alpine.js component to fetch and bind expertise page data

document.addEventListener('alpine:init', () => {
    Alpine.data('expertisePage', () => ({
        expertiseData: null,
        async init() {
            try {
                // Fetch from a local endpoint or static JSON file
                const response = await fetch('json/demo-design-agency-expertise.json');
                this.expertiseData = await response.json();
            } catch (e) {
                console.error('Failed to load expertise data:', e);
            }
        }
    }));
});
