import express from 'express';
import {
  getTodos,
  getTodo,
  createTodo,
  updateTodo,
  deleteTodo,
  migrateDescriptions
} from '../controllers/todoController.js';

const router = express.Router();

router.get('/', getTodos);
router.get('/:id', getTodo);
router.post('/', createTodo);
router.put('/:id', updateTodo);
router.delete('/:id', deleteTodo);

// One-time migration route to fill missing `description` fields (calls updateMany)
router.post('/migrate-fill-description', migrateDescriptions);

export default router;
