const { getConnection, sql } = require('../config/database');

exports.addNewClient = async (req, res) => {
  try {
    const { firstName, lastName, phone, email, address, clientTypeId } = req.body;
    
    const pool = await getConnection();
    const result = await pool.request()
      .input('FirstName', sql.NVarChar(100), firstName)
      .input('LastName', sql.NVarChar(100), lastName)
      .input('PhoneNumber', sql.NVarChar(20), phone)
      .input('Email', sql.NVarChar(100), email)
      .input('Address', sql.NVarChar(300), address)
      .input('ClientType_ID', sql.Int, clientTypeId)
      .execute('AddNewClient');
    
    res.status(201).json({
      message: result.recordset[0].Message,
      newClientId: result.recordset[0].NewClientID
    });
  } catch (error) {
    if (error.number === 50001 || error.number === 50002) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
};

exports.getOrdersCountByStatus = async (req, res) => {
  try {
    const { status } = req.params;
    const pool = await getConnection();
    
    const result = await pool.request()
      .input('Status', sql.NVarChar(100), status)
      .query('SELECT dbo.GetOrdersCountByStatus(@Status) as OrdersCount');
    
    res.json(result.recordset[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { newStatus } = req.body;
    
    const pool = await getConnection();
    const result = await pool.request()
      .input('OrderID', sql.Int, id)
      .input('NewStatus', sql.NVarChar(100), newStatus)
      .execute('UpdateOrderStatus');
    
    res.json({ message: result.recordset[0].Message });
  } catch (error) {
    if (error.number === 51000 || error.number === 51001 || error.number === 51002) {
      res.status(400).json({ 
        error: error.message,
        errorCode: error.number
      });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
};