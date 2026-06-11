import { Request, Response } from 'express';
import todoService from '../services/todoService';
import { CreateTodoRequest, UpdateTodoRequest } from '../models/Todo';

export const getAllTodos = (req: Request, res: Response): void => {
  const todos = todoService.getAllTodos();
  res.json({
    success: true,
    data: todos
  });
};

export const getTodoById = (req: Request<{ id: string }>, res: Response): void => {
  const { id } = req.params;
  const todo = todoService.getTodoById(id);

  if (!todo) {
    res.status(404).json({
      success: false,
      message: 'Todo not found'
    });
    return;
  }

  res.json({
    success: true,
    data: todo
  });
};

export const createTodo = (req: Request<{}, {}, CreateTodoRequest>, res: Response): void => {
  const { title } = req.body;

  if (!title || title.trim() === '') {
    res.status(400).json({
      success: false,
      message: 'Title is required'
    });
    return;
  }

  const todo = todoService.createTodo(req.body);
  res.status(201).json({
    success: true,
    data: todo,
    message: 'Todo created successfully'
  });
};

export const updateTodo = (req: Request<{ id: string }, {}, UpdateTodoRequest>, res: Response): void => {
  const { id } = req.params;
  const todo = todoService.updateTodo(id, req.body);

  if (!todo) {
    res.status(404).json({
      success: false,
      message: 'Todo not found'
    });
    return;
  }

  res.json({
    success: true,
    data: todo,
    message: 'Todo updated successfully'
  });
};

export const deleteTodo = (req: Request<{ id: string }>, res: Response): void => {
  const { id } = req.params;
  const success = todoService.deleteTodo(id);

  if (!success) {
    res.status(404).json({
      success: false,
      message: 'Todo not found'
    });
    return;
  }

  res.json({
    success: true,
    message: 'Todo deleted successfully'
  });
};

export const toggleTodo = (req: Request<{ id: string }>, res: Response): void => {
  const { id } = req.params;
  const todo = todoService.toggleTodo(id);

  if (!todo) {
    res.status(404).json({
      success: false,
      message: 'Todo not found'
    });
    return;
  }

  res.json({
    success: true,
    data: todo,
    message: 'Todo toggled successfully'
  });
};
