const http = require('http');

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    // 2. Handle Route "/" (and Task 3: form)
    if (url === '/') {
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>Assignment 1</title></head>');
        res.write('<body>');
        res.write('<h1>Welcome to my Node.js Server!</h1>'); // Greeting text
        // Form to submit username
        res.write('<form action="/create-user" method="POST">');
        res.write('<input type="text" name="username" placeholder="Enter username">');
        res.write('<button type="submit">Send</button>');
        res.write('</form>');
        res.write('</body>');
        res.write('</html>');
        return res.end();
    }

    // 2. Handle Route "/users"
    if (url === '/users') {
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>Users List</title></head>');
        res.write('<body>');
        res.write('<ul><li>User 1</li><li>User 2</li><li>User 3</li></ul>'); // Dummy users
        res.write('</body>');
        res.write('</html>');
        return res.end();
    }

    // 4. Handle Route "/create-user" and parse data
    if (url === '/create-user' && method === 'POST') {
        const body = [];
        // Listening for data chunks
        req.on('data', (chunk) => {
            body.push(chunk);
        });
        
        // When all data is received
        return req.on('end', () => {
            const parsedBody = Buffer.concat(body).toString();
            const username = parsedBody.split('=')[1]; // Extracts value from "username=..."
            console.log('New user created:', username); // Logging to console
            
            // Redirect back to "/"
            res.statusCode = 302;
            res.setHeader('Location', '/');
            return res.end();
        });
    }

    // Default response for any other routes
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<body><h1>Page not found!</h1></body>');
    res.write('</html>');
    res.end();
});

// 1. Spin up a Node.js-driven Server (on port 3000)
server.listen(3000, () => {
    console.log('Server is running on port 3000');
});