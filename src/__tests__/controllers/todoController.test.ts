import { Request, Response } from 'express';
import * as todoController from '../../controllers/todoController';
import todoService from '../../services/todoService';

// Mock the todoService
jest.mock('../../services/todoService');

describe('TodoController', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;

  beforeEach(() => {
    req = {};
    res = {
      json: jest.fn().mockReturnThis(),
      status: jest.fn().mockReturnThis()
    };
    jest.clearAllMocks();
  });

  describe('getAllTodos', () => {
    it('should return all todos', () => {
      const mockTodos = [
        { id: '1', title: 'Task 1', description: '', completed: false, createdAt: new Date() },
        { id: '2', title: 'Task 2', description: '', completed: true, createdAt: new Date() }
      ];

      (todoService.getAllTodos as jest.Mock).mockReturnValue(mockTodos);

      todoController.getAllTodos(req as Request, res as Response);

      expect(res.json).toHaveBeenCalledWith({
        success: true,
        data: mockTodos
      });
    });
  });

  describe('getTodoById', () => {
    it('should return a todo by id', () => {
      const mockTodo = { id: '1', title: 'Task 1', description: '', completed: false, createdAt: new Date() };
      req.params = { id: '1' };

      (todoService.getTodoById as jest.Mock).mockReturnValue(mockTodo);

      todoController.getTodoById(req as Request, res as Response);

      expect(res.json).toHaveBeenCalledWith({
        success: true,
        data: mockTodo
      });
    });

    it('should return 404 if todo not found', () => {
      req.params = { id: 'non-existent' };

      (todoService.getTodoById as jest.Mock).mockReturnValue(undefined);

      todoController.getTodoById(req as Request, res as Response);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        success: false,
        message: 'Todo not found'
      });
    });
  });

  describe('createTodo', () => {
    it('should create a new todo', () => {
      const mockTodo = { id: '1', title: 'New Task', description: '', completed: false, createdAt: new Date() };
      req.body = { title: 'New Task', description: '' };

      (todoService.createTodo as jest.Mock).mockReturnValue(mockTodo);

      todoController.createTodo(req as Request, res as Response);

      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({
        success: true,
        data: mockTodo,
        message: 'Todo created successfully'
      });
    });

    it('should return 400 if title is empty', () => {
      req.body = { title: '', description: '' };

      todoController.createTodo(req as Request, res as Response);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        success: false,
        message: 'Title is required'
      });
    });

    it('should return 400 if title is missing', () => {
      req.body = { description: '' };

      todoController.createTodo(req as Request, res as Response);

      expect(res.status).toHaveBeenCalledWith(400);
    });
  });

  describe('updateTodo', () => {
    it('should update an existing todo', () => {
      const mockTodo = { id: '1', title: 'Updated Task', description: '', completed: false, createdAt: new Date() };
      req.params = { id: '1' };
      req.body = { title: 'Updated Task' };

      (todoService.updateTodo as jest.Mock).mockReturnValue(mockTodo);

      todoController.updateTodo(req as Request, res as Response);

      expect(res.json).toHaveBeenCalledWith({
        success: true,
        data: mockTodo,
        message: 'Todo updated successfully'
      });
    });

    it('should return 404 if todo not found', () => {
      req.params = { id: 'non-existent' };
      req.body = { title: 'Updated' };

      (todoService.updateTodo as jest.Mock).mockReturnValue(null);

      todoController.updateTodo(req as Request, res as Response);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        success: false,
        message: 'Todo not found'
      });
    });
  });

  describe('deleteTodo', () => {
    it('should delete a todo', () => {
      req.params = { id: '1' };

      (todoService.deleteTodo as jest.Mock).mockReturnValue(true);

      todoController.deleteTodo(req as Request, res as Response);

      expect(res.json).toHaveBeenCalledWith({
        success: true,
        message: 'Todo deleted successfully'
      });
    });

    it('should return 404 if todo not found', () => {
      req.params = { id: 'non-existent' };

      (todoService.deleteTodo as jest.Mock).mockReturnValue(false);

      todoController.deleteTodo(req as Request, res as Response);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        success: false,
        message: 'Todo not found'
      });
    });
  });

  describe('toggleTodo', () => {
    it('should toggle todo completion status', () => {
      const mockTodo = { id: '1', title: 'Task', description: '', completed: true, createdAt: new Date() };
      req.params = { id: '1' };

      (todoService.toggleTodo as jest.Mock).mockReturnValue(mockTodo);

      todoController.toggleTodo(req as Request, res as Response);

      expect(res.json).toHaveBeenCalledWith({
        success: true,
        data: mockTodo,
        message: 'Todo toggled successfully'
      });
    });

    it('should return 404 if todo not found', () => {
      req.params = { id: 'non-existent' };

      (todoService.toggleTodo as jest.Mock).mockReturnValue(null);

      todoController.toggleTodo(req as Request, res as Response);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        success: false,
        message: 'Todo not found'
      });
    });
  });
});
