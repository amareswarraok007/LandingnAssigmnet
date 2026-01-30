const Project = require('../models/Project');
const { resolveImageUrl } = require('../utils/imageUpload');
const { cloudinaryEnabled } = require('../middleware/upload');

const getProjects = async (req, res, next) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    next(error);
  }
};

const createProject = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (!name || !description) {
      return res.status(400).json({ message: 'Name and description are required.' });
    }

    const imageUrl = await resolveImageUrl({ req, file: req.file, cloudinaryEnabled });

    const project = await Project.create({
      imageUrl,
      name,
      description
    });

    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
};

module.exports = { getProjects, createProject };
