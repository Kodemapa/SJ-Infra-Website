// expertiseService.js
// Service to fetch and provide data from demo-design-agency-expertise.json

const fs = require('fs');
const path = require('path');

const expertiseJsonPath = path.join(__dirname, '../json/demo-design-agency-expertise.json');

function getExpertiseData() {
    try {
        const data = fs.readFileSync(expertiseJsonPath, 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        console.error('Error reading expertise JSON:', err);
        return null;
    }
}

module.exports = {
    getExpertiseData
};
