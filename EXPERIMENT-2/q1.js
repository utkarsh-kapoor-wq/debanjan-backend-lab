const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'data.txt');

fs.stat(filePath, (err, stats) => {
    if (err) {
        console.error('File does not exist.');
        return;
    }
    const readStream = fs.createReadStream(filePath, 'utf8');
    readStream.on('data', (chunk) => {
        console.log(chunk)
    });
    readStream.on('error', (error) => {
        console.error('Error reading file:', error.message);
    });
});
