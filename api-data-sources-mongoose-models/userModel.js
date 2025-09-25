// api-data-sources-mongoose-models/userModel.js
const mongoose = require('mongoose');

// Define the schema for the User model.
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true, // Ensures every email is unique in the database.
  },
  age: {
    type: Number,
    required: false, // Optional for existing documents
  },
}, {
  timestamps: true // Adds createdAt and updatedAt timestamps.
});

// Create and export the Mongoose model.
const UserModel = mongoose.model('User', userSchema);

module.exports = UserModel;

