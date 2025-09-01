// workAlpine.js
// Alpine.js component to fetch and bind work page data
import { fetchWorkData } from '../../services/workService.js';

document.addEventListener('alpine:init', () => {
  Alpine.data('workPage', () => ({
    data: null,
    async init() {
      this.data = await fetchWorkData();
    }
  }));
});
