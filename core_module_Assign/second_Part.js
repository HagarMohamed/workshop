

// 1) Create an API that adds a new user to your users stored in a JSON file


const http = require('http');
const fs = require('fs');


let counterId = 3;

const server = http.createServer((req, res) => {
    // console.log((req.url));
    // console.log((req.method));
    // res.end('Hello World');


    if (req.url === '/user' && req.method === 'POST') {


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

            counterId++;
            userData.id = counterId;

            saveUserData(userData);



            res.statusCode = 201;
            res.end('User added successfully');
        });
    }
    else if (req.url.startsWith('/user/') && req.method === 'PATCH') {
        const user = getUserId(req.url.split('/')[2]);
        if (!user) {
            res.statusCode = 404;
            res.end('User not found');
            return;
        }

         let body = '';
    req.on('data', chunk => {
        body += chunk.toString();
    });

    req.on('end', () => {
        const updates = JSON.parse(body);


        const newName = updates.name;
        const newAge = updates.age;
        const newEmail = updates.email;

        user.name = newName ?? user.name;
        user.age = newAge ?? user.age;

        if (newEmail && checkEmailExists(newEmail)) {
            res.statusCode = 409;
            res.end('Email already exists');
            return;
        }
        user.email = newEmail ?? user.email;

        editUserData(user); 
        res.end('Edit user data');
    })
    }
    else if (req.url.startsWith('/user/') && req.method === 'DELETE') {
        const user = getUserId(req.url.split('/')[2]);
        console.log(req.url.split('/'));
        if (!user) {
            res.statusCode = 404;
            res.end('User not found');
            return;
        }
        deleteUserData(user);
        res.end('User deleted successfully');
    }
    else if (req.url === '/user' && req.method === 'GET') {
        const users = getUserData();
        res.end(JSON.stringify(users));
    }

    else if (req.url.startsWith('/user/') && req.method === 'GET') {
        const user = getUserId(req.url.split('/')[2]);
        if (!user) {
            res.statusCode = 404;
            res.end('User not found');
            return;
        }
        res.end(JSON.stringify(user));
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
   for (const user of users) {
        if (user.email === email) {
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

function deleteUserData(user) {
    const users = getUserData();
    const updatedUsers = users.filter(u => u.id !== user.id);
    fs.writeFileSync('./users.json', JSON.stringify(updatedUsers, null, 2));
}


function getUserId(id) {
    const users = getUserData();
    console.log(users, "Users");
    const user = users.find(user => user.id == id);
    console.log(user, "User");
    console.log(id);
    return user;
}


function editUserData(updatedUser) {
    const users = getUserData();
    const updatedUsers = users.map(user => {
        if (user.id === updatedUser.id) {
            return { ...user, ...updatedUser };
        }
        return user;
    });
    fs.writeFileSync('./users.json', JSON.stringify(updatedUsers, null, 2));
}
