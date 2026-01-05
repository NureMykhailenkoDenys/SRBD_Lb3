const { getConnection, sql } = require('../config/database');

exports.getAllOrders = async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request().query(`
      SELECT 
        o.*,
        c.FirstName + ' ' + c.LastName as ClientName,
        car.Brand + ' ' + car.Model as CarInfo
      FROM [Order] o
      JOIN Car car ON o.Car_ID = car.Car_ID
      JOIN Client c ON car.Client_ID = c.Client_ID
      ORDER BY o.DateOfOrder DESC
    `);
    res.json(result.recordset);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const pool = await getConnection();
    
    const result = await pool.request()
      .input('OrderID', sql.Int, id)
      .query('SELECT * FROM dbo.GetOrderDetails(@OrderID)');
    
    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Заказ не знайдено' });
    }
    
    const repairs = await pool.request()
      .input('orderId', sql.Int, id)
      .query(`
        SELECT r.*, m.FirstName + ' ' + m.LastName as MasterName
        FROM Repair r
        LEFT JOIN [Master] m ON r.Master_ID = m.Master_ID
        WHERE r.Order_ID = @orderId
      `);
    
    const spareParts = await pool.request()
      .input('orderId', sql.Int, id)
      .query(`
        SELECT sp.*
        FROM SpareParts sp
        JOIN Repair r ON sp.Repair_ID = r.Repair_ID
        WHERE r.Order_ID = @orderId
      `);
    
    res.json({
      order: result.recordset[0],
      repairs: repairs.recordset,
      spareParts: spareParts.recordset
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};