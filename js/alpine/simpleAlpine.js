// simpleAlpine.js
// Alpine.js component for simple.html to fetch and bind data from the service layer
import { getSimpleData } from '../../services/simpleService.js';

document.addEventListener('alpine:init', () => {
  Alpine.data('simplePage', () => ({
    data: {},
    async init() {
      this.data = await getSimpleData();
    }
  }));
});
