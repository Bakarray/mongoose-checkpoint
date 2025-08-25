const mongoose = require("mongoose");

// Define the Person Schema
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [{ type: String }],
});

// Export the model
module.exports = mongoose.model("Person", personSchema);
