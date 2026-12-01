/**
 * Global Backend Constants (Roles, Status Codes, Standard Messages)
 */

export const ROLES = {
  ADMIN: "admin",
  TEACHER: "teacher",
  STAFF: "staff",
  STUDENT: "student",
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};

export const RESPONSE_MESSAGES = {
  UNAUTHORIZED: "Authentication required or invalid session token",
  FORBIDDEN: "Access denied. Insufficient privileges.",
  NOT_FOUND: "Requested resource not found",
  SERVER_ERROR: "Internal server error. Please try again later.",
};
