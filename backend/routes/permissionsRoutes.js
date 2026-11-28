import express from "express";
import {
  assignUserPermissionRole,
  createPermissionRole,
  deletePermissionRole,
  getBatchAccess,
  getRoleAccess,
  getRoleUsers,
  updatePermissionRole,
  updateRolePermissions,
  updateTeacherBatchAccess,
} from "../controllers/permissionsController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.use(authMiddleware, roleMiddleware("admin"));

router.get("/", getRoleAccess);
router.get("/users", getRoleUsers);
router.get("/batch-access", getBatchAccess);
router.put("/batch-access/teachers/:teacherId", updateTeacherBatchAccess);
router.post("/roles", createPermissionRole);
router.put("/roles/:roleId", updatePermissionRole);
router.put("/roles/:roleId/permissions", updateRolePermissions);
router.delete("/roles/:roleId", deletePermissionRole);
router.patch("/users/:userId/role", assignUserPermissionRole);

export default router;
