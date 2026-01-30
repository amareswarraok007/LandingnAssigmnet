const Contact = require('../models/Contact');

const getContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    next(error);
  }
};

const createContact = async (req, res, next) => {
  try {
    const { fullName, email, mobile, city } = req.body;
    if (!fullName || !email || !mobile || !city) {
      return res
        .status(400)
        .json({ message: 'Full name, email, mobile, and city are required.' });
    }

    const contact = await Contact.create({
      fullName,
      email,
      mobile,
      city
    });

    res.status(201).json(contact);
  } catch (error) {
    next(error);
  }
};

module.exports = { getContacts, createContact };
