const sql = require('mssql');

const config = {
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  options: {
    trustServerCertificate: true,
    encrypt: false
  }
};

const pool = new sql.ConnectionPool(config);
const poolConnect = pool.connect();

poolConnect
  .then(() => {
    console.log('Connected to SQL Server');
  })
  .catch(err => {
    console.error('Database connection error:', err.message);
  });

async function getConnection() {
  await poolConnect;
  return pool;
}

module.exports = {
  sql,
  getConnection,
  config
};