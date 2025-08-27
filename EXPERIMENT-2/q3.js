const fs = require('fs');
const path = require('path');

const inputPath = path.join(__dirname, 'input.txt');
const outputPath = path.join(__dirname, 'output.txt');

const readStream = fs.createReadStream(inputPath);
const writeStream = fs.createWriteStream(outputPath);

readStream.pipe(writeStream);

writeStream.on('finish', () => {
    console.log('Piping complete. Data written to output.txt');
});

readStream.on('error', (err) => {
    console.error('Error reading input.txt:', err.message);
});
writeStream.on('error', (err) => {
    console.error('Error writing to output.txt:', err.message);
});
