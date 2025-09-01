// headerService.js
// Service to fetch and provide data from header.json

const fs = require('fs');
const path = require('path');

const headerJsonPath = path.join(__dirname, '../json/header.json');

function getHeaderData() {
    try {
        const data = fs.readFileSync(headerJsonPath, 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        console.error('Error reading header JSON:', err);
        return null;
    }
}

module.exports = {
    getHeaderData
};
