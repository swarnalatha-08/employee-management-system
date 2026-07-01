const express = require("express");

const employeeRoutes = require("./routes/employee.routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Employee Management API is running",
  });
});
app.use("/api/employees", employeeRoutes);
app.use(errorHandler);

module.exports = app;
