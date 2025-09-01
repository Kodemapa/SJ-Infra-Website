// contactService.js
// Service to fetch and provide data from demo-design-agency-contact.json

const fs = require('fs');
const path = require('path');

const contactJsonPath = path.join(__dirname, '../json/demo-design-agency-contact.json');

function getContactData() {
    try {
        const data = fs.readFileSync(contactJsonPath, 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        console.error('Error reading contact JSON:', err);
        return null;
    }
}

module.exports = {
    getContactData
};
