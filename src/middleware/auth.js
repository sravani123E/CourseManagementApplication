const jwt = require('jsonwebtoken');
const knex = require('../db/knex');

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

module.exports = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header) return res.status(401).json({ error: 'No authorization header' });

    const parts = header.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ error: 'Invalid authorization format' });

    const token = parts[1];
    const payload = jwt.verify(token, JWT_SECRET);
    const user = await knex('users').where({ id: payload.id }).first();
    if (!user) return res.status(401).json({ error: 'Invalid token user' });

    req.user = { id: user.id, email: user.email, name: user.name };
    next();
  } catch (err) {
    console.error(err);
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};