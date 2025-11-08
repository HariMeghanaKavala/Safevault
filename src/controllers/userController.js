const { getUserFromDatabase } = require('../models/userModel');

async function getUserInfo(req, res) {
    const user = await getUserFromDatabase(req.params.username);
    if (!user) return res.status(404).send("User not found");
    res.send(user);
}

module.exports = { getUserInfo };
