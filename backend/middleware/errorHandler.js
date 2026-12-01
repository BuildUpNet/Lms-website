/**
 * Industry Standard Error Handling Middleware for Express
 */

// 404 Route Not Found Handler
export const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Resource not found: ${req.method} ${req.originalUrl}`,
  });
};

// Global Centralized Error Handler
export const errorHandler = (err, req, res, next) => {
  console.error("Unhandled API Error:", {
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
    url: req.originalUrl,
    method: req.method,
  });

  const statusCode = err.statusCode || (res.statusCode >= 400 ? res.statusCode : 500);

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
  });
};
