const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors"); // <-- FIX: CORS IMPORT

const app = express();

// ---------- MIDDLEWARE ----------
app.use(cors()); // allow React requests
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // allow JSON body parsing

// ---------- DB CONNECTION ----------
mongoose
  .connect(
    "mongodb+srv://Nithinraonagineni:Nithinrao%402004%40nagineni@card.ise4hsd.mongodb.net/?appName=card"
  )
  .then(() => console.log("Database connected"))
  .catch((err) => console.error("DB Connection Error:", err));

// **********************************************************************
// USER REGISTRATION SCHEMA
// **********************************************************************
const userRegistrationSchema = new mongoose.Schema(
  {
    fullname: { type: String, required: true, trim: true },
    password: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    phoneno: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    gender: { type: String, required: true, trim: true },
    dob: { type: String, required: true, trim: true },
    address: { type: String, required: false, trim: true },
  },
  {
    timestamps: true,
  }
);

// **********************************************************************
// USER CARD SCHEMA
// **********************************************************************
const userProfileSchema = new mongoose.Schema(
  {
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

    skills: { type: [String], default: [] },

    colour1: { type: String, default: "#000000" },
    colour2: { type: String, default: "#000000" },
    colour3: { type: String, default: "#000000" },
    radius: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

// ---------- MODELS ----------
const UserRegistry = mongoose.model("UserRegistry", userRegistrationSchema);
const UserProfile = mongoose.model("UserProfile", userProfileSchema);

// **********************************************************************
// USER REGISTRATION
// **********************************************************************
app.post("/user/register", async (req, res) => {
  console.log("REGISTER BODY:", req.body);

  const newRegistry = new UserRegistry(req.body);

  try {
    const saved = await newRegistry.save();
    console.log("User Registered:", saved);
    res.status(200).send("Successfully registered");
  } catch (error) {
    console.error("Error saving data:", error);
    res
      .status(500)
      .send(
        "The data you entered is incorrect or already exists. Use different details to register."
      );
  }
});

// **********************************************************************
// CARD SAVE
// **********************************************************************
app.post("/user/save", async (req, res) => {
  console.log("CARD BODY:", req.body);

  const newUser = new UserProfile(req.body);

  try {
    const saved = await newUser.save();
    console.log("Card Saved:", saved);
    res.send("Data received");
  } catch (error) {
    console.error("Error saving card:", error);
    res.status(500).send("Error saving data.");
  }
});

// **********************************************************************
// LOGIN ROUTE - React fetch() POST /user/login
// **********************************************************************
app.post("/user/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("LOGIN BODY:", req.body);

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required",
      });
    }

    const user = await UserRegistry.findOne({ email: email.trim() });

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid username or password" });
    }

    if (user.password !== password) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid username or password" });
    }

    // SUCCESS
    return res.json({
      success: true,
      message: "Login successful! You are permitted to access.",
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error during login.",
    });
  }
});

// **********************************************************************
// ROOT ROUTE
// **********************************************************************
app.get("/", (req, res) => {
  res.send("Server is running");
});

// **********************************************************************
// START SERVER
// **********************************************************************
app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
