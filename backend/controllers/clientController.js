const Client = require('../models/Client');
const { resolveImageUrl } = require('../utils/imageUpload');
const { cloudinaryEnabled } = require('../middleware/upload');

const getClients = async (req, res, next) => {
  try {
    const clients = await Client.find().sort({ createdAt: -1 });
    res.json(clients);
  } catch (error) {
    next(error);
  }
};

const createClient = async (req, res, next) => {
  try {
    const { name, designation, description } = req.body;
    if (!name || !designation || !description) {
      return res
        .status(400)
        .json({ message: 'Name, designation, and description are required.' });
    }

    const imageUrl = await resolveImageUrl({ req, file: req.file, cloudinaryEnabled });

    const client = await Client.create({
      imageUrl,
      name,
      designation,
      description
    });

    res.status(201).json(client);
  } catch (error) {
    next(error);
  }
};

module.exports = { getClients, createClient };
