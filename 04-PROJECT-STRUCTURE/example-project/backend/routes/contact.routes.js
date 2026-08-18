// Routes only map URL + method -> controller. No business logic here.

const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contact.controller');
const validateContact = require('../middleware/validateContact');

router.post('/', validateContact, contactController.submitContact);

module.exports = router;
