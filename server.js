require("dotenv").config();
const mongoose = require("mongoose");
const Person = require("./models/Person");

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on("error", console.error.bind(console, "MongoDB connection error:"));
db.once("open", () => {
  console.log("Connected to MongoDB");

  // Create and Save a Record
  const person = new Person({
    name: "John Doe",
    age: 25,
    favoriteFoods: ["Pizza", "Pasta"],
  });

  person.save((err, data) => {
    if (err) return console.error(err);
    console.log("Saved Person:", data);
  });

  // Create Many Records
  const arrayOfPeople = [
    { name: "Mary", age: 30, favoriteFoods: ["Burger", "Sushi"] },
    { name: "Jane", age: 22, favoriteFoods: ["Tacos"] },
    { name: "Mary", age: 27, favoriteFoods: ["Salad"] },
  ];

  Person.create(arrayOfPeople, (err, data) => {
    if (err) return console.error(err);
    console.log("Created People:", data);
  });

  // Find all people with name "Mary"
  Person.find({ name: "Mary" }, (err, people) => {
    if (err) return console.error(err);
    console.log("Found People Named Mary:", people);
  });

  // Find one person who likes "Sushi"
  Person.findOne({ favoriteFoods: "Sushi" }, (err, person) => {
    if (err) return console.error(err);
    console.log("Found Person Who Likes Sushi:", person);
  });

  // Find person by ID
  const personId = "SOME_MONGO_ID_HERE"; // Replace with valid ID
  Person.findById(personId, (err, person) => {
    if (err) return console.error(err);
    console.log("Found Person by ID:", person);
  });

  // Find, Edit, and Save
  Person.findById(personId, (err, person) => {
    if (err) return console.error(err);
    person.favoriteFoods.push("Hamburger");
    person.save((err, updatedPerson) => {
      if (err) return console.error(err);
      console.log("Updated Person:", updatedPerson);
    });
  });

  // Find One and Update
  Person.findOneAndUpdate(
    { name: "Jane" },
    { age: 20 },
    { new: true },
    (err, updatedPerson) => {
      if (err) return console.error(err);
      console.log("Updated Jane's Age:", updatedPerson);
    }
  );

  // Remove by ID
  Person.findByIdAndRemove(personId, (err, removedPerson) => {
    if (err) return console.error(err);
    console.log("Removed Person:", removedPerson);
  });

  // Remove Many Documents
  Person.remove({ name: "Mary" }, (err, result) => {
    if (err) return console.error(err);
    console.log("Removed Mary entries:", result);
  });

  // Chain Search Helpers
  Person.find({ favoriteFoods: "Burritos" })
    .sort({ name: 1 })
    .limit(2)
    .select("-age")
    .exec((err, data) => {
      if (err) return console.error(err);
      console.log("People who like Burritos:", data);
    });
});
