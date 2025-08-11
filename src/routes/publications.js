const express = require('express');
const router = express.Router();
const publicationsController = require('../controllers/publicationsController');

router.get('/', publicationsController.getAllPublications.bind(publicationsController));

module.exports = router;