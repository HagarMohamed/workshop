

// create a server using express

const express = require('express'); 
const app = express();
const port = 4000;

app.use(express.json());

// Define routes for user management


app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.post('/user', (req, res) => {
  res.send('User added successfully');
});

app.patch('/user/:id', (req, res) => {
  res.send(`User with ID ${req.params.id} updated successfully`);
});

app.delete('/user/:id', (req, res) => {
  res.send(`User with ID ${req.params.id} deleted successfully`);
});

app.get('/user/:id', (req, res) => {
  res.send(`User with ID ${req.params.id} retrieved successfully`);
});

app.get('/user/getByName/:name', (req, res) => {
  res.send(`User with name ${req.params.name} retrieved successfully`);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

