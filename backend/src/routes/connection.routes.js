const express = require('express');
const router = express.Router();
const connectionController = require('../controllers/connection.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.post('/', authMiddleware, connectionController.createConnection);
router.put('/:id/approve', authMiddleware, connectionController.approveConnection);
router.get('/', authMiddleware, connectionController.getConnections);
router.delete('/:id', authMiddleware, connectionController.deleteConnection);

module.exports = router;
