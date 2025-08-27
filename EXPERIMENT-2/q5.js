const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'nonexistent.txt');
const readStream = fs.createReadStream(filePath);

readStream.on('error', (err) => {
    console.error('Stream error:', err.message);
});
