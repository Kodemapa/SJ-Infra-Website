// footerAlpine.js
// Alpine.js component for footer, fetches data from service and binds to HTML using HTMX
import { getFooterData } from '../../services/footerService.js';

document.addEventListener('alpine:init', () => {
  Alpine.data('footerComponent', () => ({
    data: {},
    async init() {
      this.data = await getFooterData();
      // Optionally, trigger HTMX to update footer if using hx-swap
      if (window.htmx) {
        htmx.process(document.querySelector('footer'));
      }
    }
  }));
});
