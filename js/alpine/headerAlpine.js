// headerAlpine.js
// Alpine.js component to fetch and bind header data

document.addEventListener('alpine:init', () => {
    Alpine.data('headerComponent', () => ({
        headerData: null,
        async init() {
            try {
                const response = await fetch('json/header.json');
                this.headerData = await response.json();
            } catch (e) {
                console.error('Failed to load header data:', e);
            }
        }
    }));
});
