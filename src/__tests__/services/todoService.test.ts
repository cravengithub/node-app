import todoService from '../../services/todoService';
import { Todo } from '../../models/Todo';

describe('TodoService', () => {
  beforeEach(() => {
    // Clear todos before each test
    (todoService as any).todos = [];
  });

  describe('getAllTodos', () => {
    it('should return an empty array initially', () => {
      const todos = todoService.getAllTodos();
      expect(todos).toEqual([]);
    });

    it('should return all todos', () => {
      const todo1 = todoService.createTodo({ title: 'Task 1' });
      const todo2 = todoService.createTodo({ title: 'Task 2' });
      
      const todos = todoService.getAllTodos();
      expect(todos).toHaveLength(2);
      expect(todos).toContainEqual(todo1);
      expect(todos).toContainEqual(todo2);
    });
  });

  describe('createTodo', () => {
    it('should create a new todo with default values', () => {
      const todo = todoService.createTodo({
        title: 'Test Task',
        description: 'Test Description'
      });

      expect(todo).toHaveProperty('id');
      expect(todo.title).toBe('Test Task');
      expect(todo.description).toBe('Test Description');
      expect(todo.completed).toBe(false);
      expect(todo).toHaveProperty('createdAt');
    });

    it('should generate unique IDs for different todos', () => {
      const todo1 = todoService.createTodo({ title: 'Task 1' });
      const todo2 = todoService.createTodo({ title: 'Task 2' });

      expect(todo1.id).not.toBe(todo2.id);
    });
  });

  describe('getTodoById', () => {
    it('should return undefined if todo does not exist', () => {
      const todo = todoService.getTodoById('non-existent-id');
      expect(todo).toBeUndefined();
    });

    it('should return the todo if it exists', () => {
      const createdTodo = todoService.createTodo({ title: 'Test Task' });
      const foundTodo = todoService.getTodoById(createdTodo.id);

      expect(foundTodo).toEqual(createdTodo);
    });
  });

  describe('updateTodo', () => {
    it('should return null if todo does not exist', () => {
      const result = todoService.updateTodo('non-existent-id', { title: 'New Title' });
      expect(result).toBeNull();
    });

    it('should update todo title', () => {
      const todo = todoService.createTodo({ title: 'Old Title' });
      const updated = todoService.updateTodo(todo.id, { title: 'New Title' });

      expect(updated?.title).toBe('New Title');
      expect(updated?.id).toBe(todo.id);
    });

    it('should update todo description', () => {
      const todo = todoService.createTodo({ title: 'Task' });
      const updated = todoService.updateTodo(todo.id, { description: 'New Description' });

      expect(updated?.description).toBe('New Description');
    });

    it('should update todo completed status', () => {
      const todo = todoService.createTodo({ title: 'Task' });
      const updated = todoService.updateTodo(todo.id, { completed: true });

      expect(updated?.completed).toBe(true);
    });
  });

  describe('deleteTodo', () => {
    it('should return false if todo does not exist', () => {
      const result = todoService.deleteTodo('non-existent-id');
      expect(result).toBe(false);
    });

    it('should delete and return true if todo exists', () => {
      const todo = todoService.createTodo({ title: 'Task to Delete' });
      const result = todoService.deleteTodo(todo.id);

      expect(result).toBe(true);
      expect(todoService.getTodoById(todo.id)).toBeUndefined();
    });
  });

  describe('toggleTodo', () => {
    it('should return null if todo does not exist', () => {
      const result = todoService.toggleTodo('non-existent-id');
      expect(result).toBeNull();
    });

    it('should toggle completed status from false to true', () => {
      const todo = todoService.createTodo({ title: 'Task' });
      const toggled = todoService.toggleTodo(todo.id);

      expect(toggled?.completed).toBe(true);
    });

    it('should toggle completed status from true to false', () => {
      const todo = todoService.createTodo({ title: 'Task' });
      todoService.updateTodo(todo.id, { completed: true });
      const toggled = todoService.toggleTodo(todo.id);

      expect(toggled?.completed).toBe(false);
    });
  });
});
