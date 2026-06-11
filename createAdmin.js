const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

mongoose.connect(process.env.MONGO_URI);

async function createAdmin() {

  const hashedPassword =
    await bcrypt.hash("Admin@123", 10);

  await User.create({
    name: "XTAK Admin",
    email: "admin@xtaksolutions.com",
    password: hashedPassword,
    role: "admin",
  });

  console.log("Admin Created");

  process.exit();
}

createAdmin();