const express = require('express');
const { getProjects, createProject } = require('../controllers/projectController');
const { upload } = require('../middleware/upload');

const router = express.Router();

router.get('/', getProjects);
router.post('/', upload.single('image'), createProject);

module.exports = router;
