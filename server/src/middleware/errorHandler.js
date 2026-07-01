const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  // Duplicate email
  if (err.code === 11000) {
    statusCode = 409;
    message = "Email already exists";
  }

  // Invalid MongoDB ObjectId
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid Employee ID";
  }

  res
    .status(statusCode)
    .json({ success: false, message: err.message || "Internal Server Error" });
};

module.exports = errorHandler;
