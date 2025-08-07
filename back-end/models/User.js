const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const validator = require('validator');

const userSchema = new mongoose.Schema({
  firstname: { type: String, required: true },
  lastname: { type: String, required: true },
  fathername: { type: String, required: true },
  dob: { type: Date, required: true },
  email: {
    type: String,
    required: true,
    unique: true,
    validate: [validator.isEmail, 'Please enter a valid email'],
  },
  contact: { type: String, required: true },
  gender: {
    type: String,
    enum: ['male', 'female', 'other'],
    required: true,
  },
  nic: {
    type: String,
    required: true,
    match: /^\d{5}-\d{7}-\d{1}$/,
    unique: true,
  },
  domicile: { type: String, required: true },
  city: { type: String, required: true },
  province: { type: String, required: true },
  country: { type: String, required: true },
  photo: { type: String, required: true }, // this will store the filename or URL
  password: {
  type: String,
  required: true,
  maxlength: [8, 'Password cannot be longer than 8 characters']
}

}, { timestamps: true });

// Hash the password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

module.exports = mongoose.model("users", userSchema);
