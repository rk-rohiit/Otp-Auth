class ErrorHandler extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = Number(statusCode) || 500; // ensure always integer
    Error.captureStackTrace(this, this.constructor);
  }
}

export const errorMiddleware = (err, req, res, next) => {
  // fallback defaults
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error.";

  // Handle invalid MongoDB ID
  if (err.name === "CastError") {
    message = `Invalid ${err.path}`;
    statusCode = 400;
  }

  // Handle duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue);
    message = `Duplicate field value entered: ${field}`;
    statusCode = 400;
  }

  // JWT errors
  if (err.name === "JsonWebTokenError") {
    message = "JSON Web Token is invalid. Try again.";
    statusCode = 400;
  }

  if (err.name === "TokenExpiredError") {
    message = "JSON Web Token has expired. Try again.";
    statusCode = 400;
  }

  // Validation errors (mongoose schema validation)
  if (err.name === "ValidationError") {
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join(", ");
    statusCode = 400;
  }

  // Send clean JSON response
  return res.status(statusCode).json({
    success: false,
    message,
  });
};

export default ErrorHandler;
