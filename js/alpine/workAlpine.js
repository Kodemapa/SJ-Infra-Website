// workAlpine.js
// Alpine.js component for work.html to fetch and bind data from the service layer
import { getWorkData } from '../../services/workService.js';

document.addEventListener('alpine:init', () => {
  Alpine.data('workPage', () => ({
    data: {},
    async init() {
      this.data = await getWorkData();
    }
  }));
});
