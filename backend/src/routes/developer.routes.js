const express = require('express');
const router = express.Router();
const developerController = require('../controllers/developer.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.get('/', developerController.getAllDevelopers);
router.get('/:id', developerController.getDeveloper);
router.post('/', authMiddleware, developerController.createProfile);
router.put('/:id', authMiddleware, developerController.updateProfile);

module.exports = router;
