const http = require('http');

// Create a web server
const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Welcome to My First Node.js Web Server!");
});

// Start listening on port 3000
server.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});


//node server.js
//http://localhost:3000
