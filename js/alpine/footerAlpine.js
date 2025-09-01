// footerAlpine.js
// Alpine.js component to fetch and bind footer data

document.addEventListener('alpine:init', () => {
    Alpine.data('footerComponent', () => ({
        footerData: null,
        async init() {
            try {
                const response = await fetch('json/footer.json');
                this.footerData = await response.json();
            } catch (e) {
                console.error('Failed to load footer data:', e);
            }
        }
    }));
});
