

// 1) Create an API that adds a new user to your users stored in a JSON file


const { log } = require('console');
const http = require('http');

const server = http.createServer((req, res) => {
    // console.log((req.url));
    // console.log((req.method));
    // res.end('Hello World');


    if (req.url.startsWith('/user') && req.method === 'POST') {
        res.statusCode = 201;
        res.end('User added successfully');
        
    }
    else if (req.url.startsWith('/user/') && req.method === 'PATCH') {
        res.end('Edit user data');
    }
    else if (req.url.startsWith('/user/') && req.method === 'DELETE') {
        res.end('User deleted successfully');
    }
    else if (req.url.startsWith('/user/') && req.method === 'GET') {
        res.end('User data retrieved successfully');
    }
    else {
        res.statusCode = 404;
        res.end('Invalid request');
    }
});
server.listen(3000, () => {
    console.log('Server is running on port 3000');
});
