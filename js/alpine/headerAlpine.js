// headerAlpine.js
// Alpine.js component for header, fetches data from service and binds to HTML using HTMX
import { getHeaderData } from '../../services/headerService.js';

document.addEventListener('alpine:init', () => {
  Alpine.data('headerComponent', () => ({
    data: {},
    async init() {
      this.data = await getHeaderData();
      // Optionally, trigger HTMX to update header if using hx-swap
      if (window.htmx) {
        htmx.process(document.querySelector('header'));
      }
    }
  }));
});
