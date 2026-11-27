import { Router } from "express";
import * as controller from "../controllers/eventController.js";
import { createEventRules } from "../middleware/validators.js";

const router = Router();

router.get("/", controller.listEvents);
router.get("/:id", controller.getEvent);
router.post("/", createEventRules, controller.createEvent);
router.post("/:id/register", controller.register);

export default router;
