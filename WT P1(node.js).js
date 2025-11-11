const fs = require('fs');

// 1. Create a new file and write text into it
fs.writeFile('student.txt', 'Welcome to Node.js File System Module', (err) => {
  if (err) {
    console.log('Error writing file:', err);
    return;
  }
  console.log('File created and text written.');

  // 2. Read the file contents
  fs.readFile('student.txt', 'utf8', (err, data) => {
    if (err) {
      console.log('Error reading file:', err);
      return;
    }
    console.log('File contents:', data);

    // 3. Delete the file
    fs.unlink('student.txt', (err) => {
      if (err) {
        console.log('Error deleting file:', err);
        return;
      }
      console.log('File deleted successfully.');
    });
  });
});


//Run:

//node fsOperations.js
//File created and text written successfully.
//File content: Welcome to Node.js File System Module
//File deleted successfully.
