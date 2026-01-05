const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

/**
 * @swagger
 * tags:
 *   name: Orders
 *   description:  
 */

/**
 * @swagger
 * /api/orders:
 *   get:
 *     summary: Отримати список всіх замовлень
 *     tags: [Orders]
 *     responses:
 *       200:
 *         description: Список замовлень
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   Order_ID:
 *                     type: integer
 *                   DateOfOrder:
 *                     type: string
 *                     format: date
 *                   Status:
 *                     type: string
 *                   TotalAmount:
 *                     type: number
 *                     format: float
 *                   ClientName:
 *                     type: string
 *                   CarInfo:
 *                     type: string
 */
router.get('/', orderController.getAllOrders);

/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: Отримати детальну інформацію про замовлення
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID замовлення
 *     responses:
 *       200:
 *         description: Детальна інформація про замовлення
 *       404:
 *         description: Замовлення не знайдено
 */
router.get('/:id', orderController.getOrderById);

module.exports = router;