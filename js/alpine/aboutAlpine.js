// aboutAlpine.js
// Alpine.js component for about.html to fetch and bind data from the service layer
import { getAboutData } from '../../services/aboutService.js';

document.addEventListener('alpine:init', () => {
  Alpine.data('aboutPage', () => ({
    data: {},
    async init() {
      this.data = await getAboutData();
    }
  }));
});
