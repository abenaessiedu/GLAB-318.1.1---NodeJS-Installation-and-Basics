//Part 1: Node Installation

//Part 2: Node Command Line Interface


//Part 3: Node Package Manager & Part 5: Open Exploration
console.log("Hello World")

//Part 4: Creating a Server
const http = require('http');

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');

    switch (req.url) {
        case "/blue": //http://localhost:3000/blue
            res.write("Hello World");
            break;
        case "/green": //http://localhost:3000/green
            res.write("Hello World");
            break;
        case "/test": //http://localhost:3000/test
            res.write("You've reached the test endpoint.");
            break;
        default:
    }
    res.write('<h1 style="color: red">Hello World!</h1>');
    res.write('<p>I wonder what else we can send...</p>');
    res.end();
});

server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});




