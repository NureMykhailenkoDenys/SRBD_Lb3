const express = require('express');
const router = express.Router();
const clientController = require('../controllers/clientController');

/**
 * @swagger
 * tags:
 *   name: Clients
 *   description:  
 */

/**
 * @swagger
 * /api/clients:
 *   get:
 *     summary: Отримати список всіх клієнтів
 *     tags: [Clients]
 *     responses:
 *       200:
 *         description: Список клієнтів
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   Client_ID:
 *                     type: integer
 *                   FirstName:
 *                     type: string
 *                   LastName:
 *                     type: string
 *                   PhoneNumber:
 *                     type: string
 *                   Email:
 *                     type: string
 */
router.get('/', clientController.getAllClients);

/**
 * @swagger
 * /api/clients/{id}:
 *   get:
 *     summary: Отримати детальну інформацію про клієнта
 *     tags: [Clients]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID клієнта
 *     responses:
 *       200:
 *         description: Детальна інформація про клієнта
 *       404:
 *         description: Клієнта не знайдено
 */
router.get('/:id', clientController.getClientById);

module.exports = router;