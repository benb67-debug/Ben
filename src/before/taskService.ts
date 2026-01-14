/**
 * WEAK TYPING EXAMPLES - Business Logic
 * Service layer with poor type safety
 */

import { Task, User, Project } from './models';
import * as api from './api';

// ❌ Class with untyped properties and methods
export class TaskService {
  private cache; // No type!
  private listeners; // Array? Set? Map?

  constructor(config?) {
    // config type unknown
    this.cache = {};
    this.listeners = [];
  }

  // ❌ No return type, parameters poorly typed
  async getTasks(filters?) {
    const cached = this.cache[JSON.stringify(filters)];
    if (cached) {
      return cached;
    }

    const tasks = await api.fetchTasks(filters);
    this.cache[JSON.stringify(filters)] = tasks;
    return tasks;
  }

  // ❌ Mixed return types without union
  async getTaskById(id) {
    const tasks = await this.getTasks();
    const task = tasks.find((t) => t.id === id);
    if (!task) {
      return null; // Sometimes null...
    }
    return task; // ...sometimes Task
  }

  // ❌ Function that modifies data without proper typing
  updateTaskStatus(task: any, newStatus) {
    task.status = newStatus; // No validation that newStatus is valid
    task.updatedAt = new Date(); // Date object, but type says string!
    this.notifyListeners(task);
    return task;
  }

  // ❌ Array operations without proper generic typing
  filterTasks(tasks, predicate) {
    return tasks.filter(predicate);
  }

  // ❌ Sort function with any comparator
  sortTasks(tasks, compareFn?) {
    return tasks.sort(compareFn);
  }

  // ❌ Transformation function with unknown output type
  mapTasksToViewModel(tasks) {
    return tasks.map((task) => ({
      id: task.id,
      title: task.title,
      statusLabel: this.getStatusLabel(task.status),
      dueDate: this.formatDate(task.dueDate),
    }));
  }

  // ❌ Helper with implicit 'any' return
  private getStatusLabel(status) {
    const labels = {
      pending: 'Pending',
      'in-progress': 'In Progress',
      done: 'Done',
    };
    return labels[status]; // What if status isn't in labels?
  }

  // ❌ Date formatting with loose types
  private formatDate(date) {
    if (!date) return 'No date';
    // date could be string, Date, timestamp...
    return new Date(date).toLocaleDateString();
  }

  // ❌ Event system without proper types
  addListener(callback) {
    this.listeners.push(callback);
  }

  private notifyListeners(task) {
    this.listeners.forEach((listener) => listener(task));
  }

  // ❌ Async function with unhandled promise
  async batchUpdateTasks(taskIds: any[], updates: any) {
    const promises = taskIds.map((id) => api.updateTask(id, updates));
    return Promise.all(promises); // Returns array of 'any'
  }

  // ❌ Complex business logic with weak types
  async reassignTasks(fromUser, toUser, filters?) {
    const tasks = await this.getTasks({ assignee: fromUser, ...filters });

    const results = [];
    for (const task of tasks) {
      try {
        const updated = await api.updateTask(task.id, { assignee: toUser });
        results.push({ success: true, task: updated });
      } catch (error) {
        results.push({ success: false, error: error.message });
      }
    }

    return results; // Array of mixed objects
  }

  // ❌ Object builder without proper type
  buildTaskQuery(filters) {
    const query = {};
    if (filters.status) query['status'] = filters.status;
    if (filters.assignee) query['assignee'] = filters.assignee;
    if (filters.priority) query['priority'] = filters.priority;
    return query;
  }

  // ❌ Method that returns different types based on input
  getTaskProperty(task, propertyName) {
    return task[propertyName]; // Could be literally anything
  }
}

// ❌ Factory function with no return type
export function createTaskService(config?) {
  return new TaskService(config);
}

// ❌ Utility object with untyped methods
export const taskUtils = {
  isOverdue(task) {
    return new Date(task.dueDate) < new Date();
  },
  calculateProgress(tasks) {
    const completed = tasks.filter((t) => t.status === 'done').length;
    return (completed / tasks.length) * 100;
  },
  groupByStatus(tasks) {
    return tasks.reduce((acc, task) => {
      if (!acc[task.status]) {
        acc[task.status] = [];
      }
      acc[task.status].push(task);
      return acc;
    }, {});
  },
};
