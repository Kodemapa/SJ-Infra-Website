// footerService.js
// Service to fetch and provide data from footer.json

const fs = require('fs');
const path = require('path');

const footerJsonPath = path.join(__dirname, '../json/footer.json');

function getFooterData() {
    try {
        const data = fs.readFileSync(footerJsonPath, 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        console.error('Error reading footer JSON:', err);
        return null;
    }
}

module.exports = {
    getFooterData
};
