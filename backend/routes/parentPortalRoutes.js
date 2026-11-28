import express from "express";
import { getMyChildren } from "../controllers/parentController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { permissionMiddleware } from "../middleware/permissionMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.use(authMiddleware, roleMiddleware("parent"));

router.get("/children", permissionMiddleware("parent.dashboard"), getMyChildren);

export default router;
