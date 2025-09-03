// indexAlpine.js
// Alpine.js component for index.html to fetch and bind data from the service layer
import { getIndexData } from '../services/indexService.js';

document.addEventListener('alpine:init', () => {
  Alpine.data('indexPage', () => ({
    data: {},
    async init() {
      this.data = await getIndexData();
    }
  }));
});
