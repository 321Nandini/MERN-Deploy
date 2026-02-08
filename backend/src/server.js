const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const Chat = require("./models/Chat");
const Message = require("./models/Message");
const chatRoutes = require("./routes/chatRoutes");


require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api", chatRoutes);
app.use("/api/users", require("../routes/userRoutes"));


// Connect MongoDB
connectDB();

// Test route
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
