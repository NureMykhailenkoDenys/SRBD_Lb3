const { getConnection, sql } = require('../config/database');

exports.getAllClients = async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request().query(`
      SELECT c.*, ct.Name as ClientTypeName 
      FROM Client c
      JOIN ClientType ct ON c.ClientType_ID = ct.ClientType_ID
      ORDER BY c.LastName, c.FirstName
    `);
    res.json(result.recordset);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getClientById = async (req, res) => {
  try {
    const { id } = req.params;
    const pool = await getConnection();
    
    const result = await pool.request()
      .input('id', sql.Int, id)
      .query(`
        SELECT c.*, ct.Name as ClientTypeName, ct.Discount as TypeDiscount
        FROM Client c
        JOIN ClientType ct ON c.ClientType_ID = ct.ClientType_ID
        WHERE c.Client_ID = @id
      `);
    
    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Клієнта не знайдено' });
    }
    
    const cars = await pool.request()
      .input('clientId', sql.Int, id)
      .query('SELECT * FROM Car WHERE Client_ID = @clientId');
    
    const orders = await pool.request()
      .input('clientId', sql.Int, id)
      .query(`
        SELECT o.*, car.Brand, car.Model
        FROM [Order] o
        JOIN Car car ON o.Car_ID = car.Car_ID
        WHERE car.Client_ID = @clientId
        ORDER BY o.DateOfOrder DESC
      `);
    
    res.json({
      client: result.recordset[0],
      cars: cars.recordset,
      orders: orders.recordset
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};