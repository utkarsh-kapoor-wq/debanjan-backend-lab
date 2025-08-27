// q4.js
// Reading into a file asynchronously and handling error if file not found

const fs = require('fs');

fs.readFile('input.txt', 'utf8', (err, data) => {
  if (err) {
      console.error('Error reading file:', err);
    return;
  }
  console.log('File content:', data);
});
