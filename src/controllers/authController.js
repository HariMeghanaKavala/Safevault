const bcrypt = require('bcrypt');
const { getUserFromDatabase } = require('../models/userModel');

async function authenticateUser(req, res) {
    const { username, password } = req.body;
    const user = await getUserFromDatabase(username);

    if (!user) return res.status(400).send("User not found");

    const validPassword = await bcrypt.compare(password, user.passwordHash);
    if (!validPassword) return res.status(400).send("Invalid password");

    res.send("Login successful");
}

module.exports = { authenticateUser };
