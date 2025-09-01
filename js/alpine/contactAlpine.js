// contactAlpine.js
// Alpine.js component to fetch and bind contact page data

document.addEventListener('alpine:init', () => {
    Alpine.data('contactPage', () => ({
        contactData: null,
        async init() {
            try {
                // Fetch from a local endpoint or static JSON file
                const response = await fetch('json/demo-design-agency-contact.json');
                this.contactData = await response.json();
            } catch (e) {
                console.error('Failed to load contact data:', e);
            }
        }
    }));
});
