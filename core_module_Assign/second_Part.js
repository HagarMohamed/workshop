

// 1) Create an API that adds a new user to your users stored in a JSON file


const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    // console.log((req.url));
    // console.log((req.method));
    // res.end('Hello World');


    if (req.url.startsWith('/user') && req.method === 'POST') {


        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            const userData = JSON.parse(body);
            console.log('User data received:', userData);
            console.log(userData.name);
            console.log(userData.age);
            console.log(userData.email);
            if (!userData.name || !userData.age || !userData.email) {
                res.statusCode = 400;
                res.end('Invalid user data');
                return;
            }


            if (checkEmailExists(userData.email)) {
                res.statusCode = 409;
                res.end('Email already exists');
                return;
            }


            saveUserData(userData);



            res.statusCode = 201;
            res.end('User added successfully');
        });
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


function checkEmailExists(email) {
   // const users = JSON.parse(fs.readFileSync('./users.json', 'utf8'));
   const users = getUserData();
   for (const id in users) {
        if (users[id].email === email) {
            return true;
        }
    }
    return false;
    // return users.some(user => user.email === email);
  //  return false;
}


function getUserData() {
    const users = JSON.parse(fs.readFileSync('./users.json', 'utf8'));
    return users;
}


function saveUserData(userData) {
    const users = getUserData();
    users.push(userData);
    fs.writeFileSync('./users.json', JSON.stringify(users, null, 2));
}