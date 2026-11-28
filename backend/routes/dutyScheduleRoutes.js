import express from "express";
import {
  deleteEmployeeDutySchedule,
  getDutySchedules,
  getEmployeeDutySchedule,
  getMyDutySchedule,
  saveEmployeeDutySchedule,
} from "../controllers/dutyScheduleController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";
import { permissionMiddleware } from "../middleware/permissionMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", permissionMiddleware("resource.duty_schedules"), getDutySchedules);
router.get("/mine", roleMiddleware("teacher", "staff"), permissionMiddleware("employee.schedule"), getMyDutySchedule);
router.get("/employee/:employeeType/:employeeId", permissionMiddleware("resource.duty_schedules"), getEmployeeDutySchedule);
router.put("/:employeeType/:employeeId", permissionMiddleware("resource.duty_schedules"), saveEmployeeDutySchedule);
router.delete("/:employeeType/:employeeId", permissionMiddleware("resource.duty_schedules"), deleteEmployeeDutySchedule);

export default router;
