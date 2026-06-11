import { Router } from 'express';
import {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
  toggleTodo
} from '../controllers/todoController';

const todoRoutes = Router();

// Routes
todoRoutes.get('/', getAllTodos);
todoRoutes.get('/:id', getTodoById);
todoRoutes.post('/', createTodo);
todoRoutes.put('/:id', updateTodo);
todoRoutes.delete('/:id', deleteTodo);
todoRoutes.patch('/:id/toggle', toggleTodo);

export default todoRoutes;
