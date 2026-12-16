const express = require('express');
const { getProjects, getCertificates, createContact } = require('../controllers/portfolioController');
const { contactValidationRules, handleValidation } = require('../middleware/validation');

const router = express.Router();

router.get('/projects', getProjects);
router.get('/certificates', getCertificates);
router.post('/contact', contactValidationRules, handleValidation, createContact);

module.exports = router;
