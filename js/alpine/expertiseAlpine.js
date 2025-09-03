// expertiseAlpine.js
// Alpine.js component for expertise.html to fetch and bind data from the service layer
import { getExpertiseData } from '../../services/expertiseService.js';

document.addEventListener('alpine:init', () => {
  Alpine.data('expertisePage', () => ({
    data: {},
    async init() {
      this.data = await getExpertiseData();
    }
  }));
});
