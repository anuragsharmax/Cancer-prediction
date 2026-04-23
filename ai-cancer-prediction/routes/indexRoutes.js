const express = require('express');
const router = express.Router();
const upload = require('../config/multerConfig');
const predictionController = require('../controllers/predictionController');

router.get('/', predictionController.renderHome);
router.get('/about', predictionController.renderAbout);
router.post('/predict', upload.single('scanImage'), predictionController.processPrediction);

module.exports = router;