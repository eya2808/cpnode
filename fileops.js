// fileops.js
const fs = require('fs').promises;
const path = require('path');

(async () => {
  try {
    const filename = path.join(__dirname, 'welcome.txt');
    const dataToWrite = 'Hello Node\n';

    // Write the file
    await fs.writeFile(filename, dataToWrite, 'utf8');
    console.log(`Wrote to ${filename}`);

    // Read the file back
    const contents = await fs.readFile(filename, 'utf8');
    console.log('File contents:');
    console.log(contents);
  } catch (err) {
    console.error('Error:', err);
  }
})();
