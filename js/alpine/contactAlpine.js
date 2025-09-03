// contactAlpine.js
// Alpine.js component for contact.html to fetch and bind data from the service layer
import { getContactData } from '../../services/contactService.js';

document.addEventListener('alpine:init', () => {
  Alpine.data('contactPage', () => ({
    data: {},
    async init() {
      this.data = await getContactData();
    }
  }));
});
