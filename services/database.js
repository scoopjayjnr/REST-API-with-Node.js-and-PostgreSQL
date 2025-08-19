const { Pool } = require('pg')

const pool = new Pool ({
    connectionString: 'postgresql://postgres:sunflower123@localhost:5433/postgres'
})

module.exports = { pool }