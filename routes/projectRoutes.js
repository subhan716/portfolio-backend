import express from 'express';
import { getProjects, createProject } from '../controllers/projectController.js';

const router = express.Router();

// GET all projects
router.get('/', getProjects);

// POST a new project
router.post('/', createProject);

export default router;
