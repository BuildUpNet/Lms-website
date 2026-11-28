import { userHasAnyPermission } from "../services/permissions.js";

export const permissionMiddleware = (...permissionKeys) => async (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ success: false, message: "Not authenticated." });
  }

  try {
    if (await userHasAnyPermission(req.user.user_id, req.user.role, permissionKeys)) {
      return next();
    }
    return res.status(403).json({
      success: false,
      message: "Access denied. This role does not have permission for this resource.",
      requiredPermissions: permissionKeys,
    });
  } catch (error) {
    console.error(`Failed to verify permissions ${permissionKeys.join(", ")}:`, error);
    return res.status(500).json({ success: false, message: "Could not verify access permissions." });
  }
};
