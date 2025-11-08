const express = require('express');
const bodyParser = require('body-parser');
const { authenticateUser } = require('./src/controllers/authController');
const { getUserInfo } = require('./src/controllers/userController');

const app = express();
app.use(bodyParser.json());

app.post('/login', authenticateUser);
app.get('/user/:username', getUserInfo);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
