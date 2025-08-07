const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const User = require('../models/User');

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// Register route
router.post('/register', upload.single('photo'), async (req, res) => {
  try {
    const {
      firstname, lastname, fathername, dob, email,
      contact, gender, nic, domicile, city, province,
      country, password
    } = req.body;

    const photo = req.file?.filename;

    const newUser = new User({
      firstname,
      lastname,
      fathername,
      dob,
      email,
      contact,
      gender,
      nic,
      domicile,
      city,
      province,
      country,
      password,
      photo,
    });

    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
