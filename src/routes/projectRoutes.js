import express from "express";

import {
  createProject,
  getProjects,
  deleteProject,
  getProjectById,
  updateProject,
} from "../controllers/projectController.js";


import protect from "../middleware/authMiddleware.js";

const router =
  express.Router();

router.post(
  "/",
  createProject
);

router.get(
  "/",
  getProjects
);

router.delete(
  "/:id",
  deleteProject
);
router.get(
  "/:id",
  getProjectById
);

router.put(
  "/:id",
  updateProject
);


export default router;