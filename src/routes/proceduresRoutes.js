const express = require('express');
const router = express.Router();
const proceduresController = require('../controllers/proceduresController');

/**
 * @swagger
 * tags:
 *   name: Procedures
 *   description:  
 */

/**
 * @swagger
 * /api/procedures/clients:
 *   post:
 *     summary: Додати нового клієнта 
 *     tags: [Procedures]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - firstName
 *               - lastName
 *               - phone
 *               - email
 *               - clientTypeId
 *             properties:
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               phone:
 *                 type: string
 *               email:
 *                 type: string
 *               address:
 *                 type: string
 *               clientTypeId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Клієнта успішно додано
 *       400:
 *         description: Помилка валідації
 *       500:
 *         description: Внутрішня помилка сервера
 */
router.post('/clients', proceduresController.addNewClient);

/**
 * @swagger
 * /api/procedures/orders/count/{status}:
 *   get:
 *     summary: Отримати кількість замовлень за статусом
 *     tags: [Procedures]
 *     parameters:
 *       - in: path
 *         name: status
 *         required: true
 *         schema:
 *           type: string
 *           enum: [Виконано, В роботі, Скасовано, Очікується]
 *         description: Статус замовлення
 *     responses:
 *       200:
 *         description: Кількість замовлень
 */
router.get('/orders/count/:status', proceduresController.getOrdersCountByStatus);

/**
 * @swagger
 * /api/procedures/orders/{id}/status:
 *   put:
 *     summary: Оновити статус замовлення
 *     tags: [Procedures]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID замовлення
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - newStatus
 *             properties:
 *               newStatus:
 *                 type: string
 *                 enum: [Виконано, В роботі, Скасовано, Очікується]
 *     responses:
 *       200:
 *         description: Статус успішно оновлено
 *       400:
 *         description: Помилка валідації
 *       500:
 *         description: Внутрішня помилка сервера
 */
router.put('/orders/:id/status', proceduresController.updateOrderStatus);

module.exports = router;