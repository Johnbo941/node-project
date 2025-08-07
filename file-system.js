const fs = require('fs');

// Step 1: Create welcome.txt with "Hello Node"
fs.writeFileSync('welcome.txt', 'Hello Node');

// Step 2: Read and log content from hello.txt
fs.readFile('hello.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }
  console.log('Content of hello.txt:', data);
});
