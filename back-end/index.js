const express = require("express");
const app = express();
const cors = require("cors");
const multer = require("multer");
const path = require("path");
require("./db/config");
const User = require("./models/User");

app.use(cors());
app.use("/uploads", express.static("uploads"));

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

app.post("/api/register", upload.single("photo"), async (req, res) => {
  try {
    const {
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
    } = req.body;

    const photo = req.file?.filename;

    const user = new User({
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

    const result = await user.save();
    res.status(201).send(result);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).send({ error: "Registration failed" });
  }
});

app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
