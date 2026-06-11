import { Todo, CreateTodoRequest, UpdateTodoRequest } from '../models/Todo';
import { v4 as uuidv4 } from 'uuid';

class TodoService {
  private todos: Todo[] = [];

  getAllTodos(): Todo[] {
    return this.todos;
  }

  getTodoById(id: string): Todo | undefined {
    return this.todos.find(todo => todo.id === id);
  }

  createTodo(data: CreateTodoRequest): Todo {
    const todo: Todo = {
      id: uuidv4(),
      title: data.title,
      description: data.description || '',
      completed: false,
      createdAt: new Date()
    };
    this.todos.push(todo);
    return todo;
  }

  updateTodo(id: string, data: UpdateTodoRequest): Todo | null {
    const todo = this.todos.find(t => t.id === id);
    if (!todo) return null;

    if (data.title !== undefined) todo.title = data.title;
    if (data.description !== undefined) todo.description = data.description;
    if (data.completed !== undefined) todo.completed = data.completed;

    return todo;
  }

  deleteTodo(id: string): boolean {
    const index = this.todos.findIndex(t => t.id === id);
    if (index === -1) return false;

    this.todos.splice(index, 1);
    return true;
  }

  toggleTodo(id: string): Todo | null {
    const todo = this.todos.find(t => t.id === id);
    if (!todo) return null;

    todo.completed = !todo.completed;
    return todo;
  }
}

export default new TodoService();
