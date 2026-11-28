import express from "express";
import {
  createParentAccount,
  getParentAccounts,
  updateParentStudents,
} from "../controllers/parentController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.use(authMiddleware, roleMiddleware("admin"));

router.get("/", getParentAccounts);
router.post("/", createParentAccount);
router.put("/:parentId/students", updateParentStudents);

export default router;
