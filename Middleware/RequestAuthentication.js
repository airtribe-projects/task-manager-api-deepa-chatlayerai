require('dotenv').config();

const SERVER_AUTHENTICATION_KEY = process.env.SERVER_AUTHENTICATION_KEY;

const requestAuthentication = (req, res, next)  => {
    const authHeader = req.headers;
    const authKey = authHeader['authorization'];

    if (!authKey || authKey !== SERVER_AUTHENTICATION_KEY) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    next();
};

module.exports = requestAuthentication;