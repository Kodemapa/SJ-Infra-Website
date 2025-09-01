// agencyAlpine.js
// Alpine.js component to fetch and bind agency (main page) data
import { fetchAgencyData } from '../../services/agencyService.js';

document.addEventListener('alpine:init', () => {
  Alpine.data('agencyPage', () => ({
    data: null,
    async init() {
      this.data = await fetchAgencyData();
    }
  }));
});
