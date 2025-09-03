// indexAlpine.js
// Alpine.js component for index.html to fetch and bind data from the service layer
import { fetchIndexMainContent } from '../../services/indexService.js';

document.addEventListener('alpine:init', () => {
  Alpine.data('indexMainContent', () => ({
    mainContent: null,
    loading: true,
    error: null,
    async init() {
      try {
        this.mainContent = await fetchIndexMainContent();
      } catch (e) {
        this.error = e.message;
      } finally {
        this.loading = false;
      }
    }
  }));
});
