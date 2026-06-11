const express = require("express");
const router = express.Router();

const {
  getUsers,
} = require("../controllers/adminController");

router.get("/users", getUsers);

module.exports = router;