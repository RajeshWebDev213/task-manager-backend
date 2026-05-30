import express from "express";

import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  getTaskById
} from "../controllers/taskController.js";

import protect from "../middleware/authMiddleware.js";

const router =
  express.Router();

router.post(
  "/",
  protect,
  createTask
);

router.get(
  "/:projectId",
  protect,
  getTasks
);

router.put(
  "/:id",
  protect,
  updateTask
);

router.delete(
  "/:id",
  protect,
  deleteTask
);
router.get(
  "/details/:id",
  protect,
  getTaskById
);

export default router;