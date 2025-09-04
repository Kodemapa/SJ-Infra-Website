// aboutAlpine.js
// Alpine.js component for about.html to fetch and bind data from the service layer

import Alpine from 'https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/module.esm.js';
import { getAboutData } from '../../services/aboutService.js';

document.addEventListener('alpine:init', () => {
  Alpine.data('aboutPage', () => ({
    aboutContent: {},
    async init() {
      this.aboutContent = await getAboutData();
    }
  }));
});

window.Alpine = Alpine;
document.addEventListener('alpine:init', () => {
  Alpine.data('aboutPage', () => ({
    aboutContent: {},
    async init() {
      this.aboutContent = await getAboutData();
    }
  }));
});
Alpine.start();
