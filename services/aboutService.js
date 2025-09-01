// aboutService.js
// Service to fetch and provide data from demo-design-agency-about.json

const fs = require('fs');
const path = require('path');

const aboutJsonPath = path.join(__dirname, '../json/demo-design-agency-about.json');

function getAboutData() {
    try {
        const data = fs.readFileSync(aboutJsonPath, 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        console.error('Error reading about JSON:', err);
        return null;
    }
}

module.exports = {
    getAboutData
};
