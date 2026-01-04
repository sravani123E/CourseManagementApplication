const environment = process.env.NODE_ENV || 'development';
const config = require('../../knexfile')[environment];
const Knex = require('knex');

const knex = Knex(config);

module.exports = knex;