const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const budgetRoutes = require("./routes/budgetRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const adminRoutes = require("./routes/adminRoutes");

const { getWeeklyReport } = require("./controllers/reportController");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Test route: /api/expense/test-recent (newest added first)
app.get("/api/expense/test-recent", async (req, res) => {
  try {
    const Expense = require("./models/Expense");

    // Fetch oldest → newest
    const expenses = await Expense.find()
      .sort({ _id: 1 })
      .limit(10)
      .select("title amount category date");

    // Reverse so newest → oldest
    const reversed = expenses.reverse();

    res.json(reversed);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/budget", budgetRoutes);
app.use("/api/expense", expenseRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/admin", adminRoutes);

// Weekly report route
app.get("/api/reports/weekly", authMiddleware, getWeeklyReport);

// Test route
app.get("/", (req, res) => {
  res.send("Budget Planner Backend is Running!");
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
