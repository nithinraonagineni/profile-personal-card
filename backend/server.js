const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.urlencoded({ extended: true }));

// Moved the Schema and Model Definition outside of the route handler
// to prevent the OverwriteModelError, which is a structural necessity.
mongoose
  .connect(
    "mongodb+srv://Nithinraonagineni:Nithinrao%402004%40nagineni@card.ise4hsd.mongodb.net/?appName=card"
  )
  .then(console.log("Database connected"));
const userProfileSchema = new mongoose.Schema(
  {
    // --- Contact Information ---
    fullname: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    phoneno: { type: String, required: true, trim: true },
    address: { type: String, required: false, trim: true },

    // --- Skills (Recommended Array Structure) ---
    skills: { type: [String], default: [] }, // Array of Strings

    // --- Design/Preference Settings ---
    colour1: { type: String, default: "#000000" },
    colour2: { type: String, default: "#000000" },
    colour3: { type: String, default: "#000000" },
    radius: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);
// Create the Mongoose Model
const UserProfile = mongoose.model("UserProfile", userProfileSchema);

app.post("/user/save", async (req, res) => {
  console.log(req.body);
  const newUser = new UserProfile(req.body);
  // creating a new user block to store user data
  try {
    const saveUser = await newUser.save();
    console.log("data saved " + saveUser);
    res.send("Data received");
  } catch (error) {
    console.error("Error saving data:", error);
    res.status(500).send("Error saving data.");
  }
});
app.get("/", (req, res) => {
  mongoose
    .connect(
      "mongodb+srv://Nithinraonagineni:Nithinrao%402004%40nagineni@card.ise4hsd.mongodb.net/?appName=card"
    )
    .then(() => console.log("connected to database"))
    .catch((err) => console.error("Connection failed:", err));

  res.send("this is from server");
});

app.listen(5000, () => {
  console.log("this is running  on 'http://localhost:5000'");
});
