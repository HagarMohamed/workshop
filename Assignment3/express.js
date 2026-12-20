// create a server using express

const express = require("express");
const app = express();
const port = 4000;

app.use(express.json());

const fs = require('fs');

let count = 0;

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.post("/user", (req, res) => {

  const { name, age, email } = req.body;

  if (!name || !age || !email) {
    res.status(400).send("Invalid user data");
    return;
  }
  
  if(checkEmail(email)){
    res.status(400).send("Email Exists")
    return;

  }

  const insertedUser = {id: count + 1, name: name, age: age, email: email };
  saveUserData(insertedUser)
  count++;

  res.status(200).send("User added successfully");
});

app.patch("/user/:id", (req, res) => {

    const userId = req.params.id;
    const users = getUserData();

    const foundedUser = users.find((user) => user.id == userId)

    if(!foundedUser){
        res.status(400).send("User Not Found")
        return;
    }
    console.log("New Name1", foundedUser.name);
    

    if(req.body.name){
        foundedUser.name = req.body.name
    }
     if(req.body.age){
        foundedUser.age = req.body.age
    }

     if(req.body.email){
        const exitedUserByEmail = users.find((user) => user.email === req.body.email)
        if(!exitedUserByEmail){
            foundedUser.email = req.body.email
        }else{
            res.status(400).send("Email Existed")
            return;
        }
    }

    console.log("New Name2", foundedUser.name);

    fs.writeFileSync('./users.json', JSON.stringify(users, null, 2));
    


   res.send(`User with ID ${userId} updated successfully`);
});

app.delete("/user/:id", (req, res) => {
    const userId = req.params.id;
    const users = getUserData();
    const updatedUsers = users.filter((user)=> user.id != userId)

    if (updatedUsers.length === users.length) {
        return res.status(404).json({ message: "User ID not found." });
    }

    fs.writeFileSync('./users.json', JSON.stringify(updatedUsers, null, 2));

    res.send(`User with ID ${userId} deleted successfully`);
});

app.get("/user/filter", (req, res) =>{

    console.log("log")
    const users = getUserData();

    const minAge = req.query.minAge
    console.log(req.query.minAge, "aaaaaaa");
    

    const filteredUser = users.filter((user) => user.age >= minAge)

    res.status(200).send(filteredUser)

    
});

app.get("/user/:id", (req, res) => {

    const userId = req.params.id;
    const users = getUserData()
    const foundedUser =  users.find((user)=> user.id == userId)
    if(foundedUser){
        res.status(200).send(foundedUser);
        return;
    }
    
  res.status(400).send(`User with ID ${userId} NotFound`);
});

app.get("/user/getByName/:name", (req, res) => {

    const users = getUserData();
    const foundUser = users.find((user) => user.name === req.params.name)
    if(foundUser){
        res.status(200).send(foundUser);
        return;
    }
  res.status(400).send(`User with name ${req.params.name} NotFound`);
});



app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});



function getUserData() {
    const users = JSON.parse(fs.readFileSync('./users.json', 'utf8'));
    return users;
}


function saveUserData(userData) {
    const users = getUserData();
    users.push(userData);
    fs.writeFileSync('./users.json', JSON.stringify(users, null, 2));
}


function checkEmail(email){
    const users = getUserData();
    const findetUser = users.find((user)=>user.email == email)
    if(findetUser){
        return true;
    }else{
        return false;
    }
}