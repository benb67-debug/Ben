/**
 * STRONG TYPING EXAMPLES - Business Logic
 * Service layer with complete type safety
 */

import {
  Task,
  TaskId,
  User,
  UserId,
  TaskStatus,
  TaskPriority,
  TaskFilters,
  CreateTaskInput,
  UpdateTaskInput,
  PaginationParams,
  PaginatedResponse,
  ApiResponse,
  Result,
} from './models';
import * as api from './api';

// ✅ Type-safe cache entry
interface CacheEntry<T> {
  readonly data: T;
  readonly timestamp: number;
}

// ✅ Listener type for type-safe event handling
type TaskEventListener = (task: Task) => void;

// ✅ Configuration interface
interface TaskServiceConfig {
  readonly cacheTimeout: number;
  readonly enableCache: boolean;
}

// ✅ View model with specific structure
interface TaskViewModel {
  readonly id: TaskId;
  readonly title: string;
  readonly statusLabel: string;
  readonly priorityLabel: string;
  readonly dueDate: string;
  readonly isOverdue: boolean;
}

// ✅ Batch update result with discriminated union
type BatchUpdateResult =
  | { readonly success: true; readonly task: Task }
  | { readonly success: false; readonly taskId: TaskId; readonly error: string };

// ✅ Class with fully typed properties and methods
export class TaskService {
  private readonly cache: Map<string, CacheEntry<PaginatedResponse<Task>>>;
  private readonly listeners: Set<TaskEventListener>;
  private readonly config: TaskServiceConfig;

  constructor(config?: Partial<TaskServiceConfig>) {
    this.cache = new Map();
    this.listeners = new Set();
    this.config = {
      cacheTimeout: config?.cacheTimeout ?? 60000,
      enableCache: config?.enableCache ?? true,
    };
  }

  // ✅ Properly typed async method with explicit return
  async getTasks(
    filters?: TaskFilters,
    pagination?: PaginationParams
  ): Promise<ApiResponse<PaginatedResponse<Task>>> {
    const cacheKey = JSON.stringify({ filters, pagination });

    if (this.config.enableCache) {
      const cached = this.cache.get(cacheKey);
      if (cached && Date.now() - cached.timestamp < this.config.cacheTimeout) {
        return {
          success: true,
          data: cached.data,
          timestamp: new Date(cached.timestamp),
        };
      }
    }

    const response = await api.fetchTasks(filters, pagination);

    if (response.success && this.config.enableCache) {
      this.cache.set(cacheKey, {
        data: response.data,
        timestamp: Date.now(),
      });
    }

    return response;
  }

  // ✅ Method with explicit null handling in return type
  async getTaskById(id: TaskId): Promise<Task | null> {
    const response = await this.getTasks();

    if (!response.success) {
      return null;
    }

    const task = response.data.items.find((t) => t.id === id);
    return task ?? null;
  }

  // ✅ Status update with validation and proper typing
  async updateTaskStatus(
    taskId: TaskId,
    newStatus: TaskStatus
  ): Promise<Result<Task, string>> {
    // Validate status transition (example business logic)
    const currentTask = await this.getTaskById(taskId);
    if (!currentTask) {
      return { ok: false, error: 'Task not found' };
    }

    if (!this.isValidStatusTransition(currentTask.status, newStatus)) {
      return {
        ok: false,
        error: `Cannot transition from ${currentTask.status} to ${newStatus}`,
      };
    }

    const response = await api.updateTask(taskId, {
      status: newStatus,
      updatedAt: new Date(),
    });

    if (!response.success) {
      return { ok: false, error: response.error.message };
    }

    this.notifyListeners(response.data);
    return { ok: true, value: response.data };
  }

  // ✅ Private helper with explicit types
  private isValidStatusTransition(
    from: TaskStatus,
    to: TaskStatus
  ): boolean {
    const validTransitions: Record<TaskStatus, ReadonlyArray<TaskStatus>> = {
      [TaskStatus.Pending]: [TaskStatus.InProgress, TaskStatus.Cancelled],
      [TaskStatus.InProgress]: [TaskStatus.Done, TaskStatus.Pending, TaskStatus.Cancelled],
      [TaskStatus.Done]: [TaskStatus.InProgress],
      [TaskStatus.Cancelled]: [TaskStatus.Pending],
    };

    return validTransitions[from].includes(to);
  }

  // ✅ Generic filter with proper type constraints
  filterTasks<T extends Task>(
    tasks: ReadonlyArray<T>,
    predicate: (task: T) => boolean
  ): ReadonlyArray<T> {
    return tasks.filter(predicate);
  }

  // ✅ Sort with typed comparator function
  sortTasks<T extends Task>(
    tasks: ReadonlyArray<T>,
    compareFn: (a: T, b: T) => number
  ): ReadonlyArray<T> {
    return [...tasks].sort(compareFn);
  }

  // ✅ Transformation with explicit view model type
  mapTasksToViewModel(
    tasks: ReadonlyArray<Task>
  ): ReadonlyArray<TaskViewModel> {
    return tasks.map((task) => ({
      id: task.id,
      title: task.title,
      statusLabel: this.getStatusLabel(task.status),
      priorityLabel: this.getPriorityLabel(task.priority),
      dueDate: this.formatDate(task.dueDate),
      isOverdue: this.isTaskOverdue(task),
    }));
  }

  // ✅ Helper with exhaustive switch and return type
  private getStatusLabel(status: TaskStatus): string {
    switch (status) {
      case TaskStatus.Pending:
        return 'Pending';
      case TaskStatus.InProgress:
        return 'In Progress';
      case TaskStatus.Done:
        return 'Done';
      case TaskStatus.Cancelled:
        return 'Cancelled';
      default:
        // Exhaustiveness check - TypeScript will error if we miss a case
        const _exhaustive: never = status;
        return _exhaustive;
    }
  }

  // ✅ Priority helper with const enum
  private getPriorityLabel(priority: TaskPriority): string {
    switch (priority) {
      case TaskPriority.Low:
        return 'Low';
      case TaskPriority.Medium:
        return 'Medium';
      case TaskPriority.High:
        return 'High';
      case TaskPriority.Critical:
        return 'Critical';
      default:
        const _exhaustive: never = priority;
        return _exhaustive;
    }
  }

  // ✅ Date formatting with proper null handling
  private formatDate(date: Date | null): string {
    if (date === null) {
      return 'No date';
    }
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }

  // ✅ Business logic with explicit boolean return
  private isTaskOverdue(task: Task): boolean {
    if (task.dueDate === null || task.status === TaskStatus.Done) {
      return false;
    }
    return task.dueDate < new Date();
  }

  // ✅ Type-safe event listener management
  addListener(callback: TaskEventListener): () => void {
    this.listeners.add(callback);
    // Return cleanup function
    return () => this.listeners.delete(callback);
  }

  private notifyListeners(task: Task): void {
    this.listeners.forEach((listener) => {
      try {
        listener(task);
      } catch (error) {
        console.error('Listener error:', error);
      }
    });
  }

  // ✅ Batch operations with proper result typing
  async batchUpdateTasks(
    taskIds: ReadonlyArray<TaskId>,
    updates: UpdateTaskInput
  ): Promise<ReadonlyArray<BatchUpdateResult>> {
    const promises = taskIds.map(async (id): Promise<BatchUpdateResult> => {
      const response = await api.updateTask(id, updates);

      if (response.success) {
        return { success: true, task: response.data };
      }

      return {
        success: false,
        taskId: id,
        error: response.error.message,
      };
    });

    return Promise.all(promises);
  }

  // ✅ Complex business logic with proper typing
  async reassignTasks(
    fromUserId: UserId,
    toUser: User,
    filters?: Omit<TaskFilters, 'assignee'>
  ): Promise<Result<ReadonlyArray<Task>, string>> {
    const response = await this.getTasks({
      ...filters,
      assignee: fromUserId,
    });

    if (!response.success) {
      return { ok: false, error: response.error.message };
    }

    const results = await this.batchUpdateTasks(
      response.data.items.map((task) => task.id),
      { assignee: toUser }
    );

    const successfulUpdates = results
      .filter((r): r is Extract<BatchUpdateResult, { success: true }> => r.success)
      .map((r) => r.task);

    return { ok: true, value: successfulUpdates };
  }

  // ✅ Query builder with proper return type
  buildTaskQuery(filters: TaskFilters): Readonly<Record<string, unknown>> {
    const query: Record<string, unknown> = {};

    if (filters.status !== undefined) {
      query['status'] = filters.status;
    }
    if (filters.assignee !== undefined) {
      query['assignee'] = filters.assignee;
    }
    if (filters.priority !== undefined) {
      query['priority'] = filters.priority;
    }
    if (filters.tags !== undefined) {
      query['tags'] = filters.tags;
    }
    if (filters.dueBefore !== undefined) {
      query['dueBefore'] = filters.dueBefore.toISOString();
    }
    if (filters.dueAfter !== undefined) {
      query['dueAfter'] = filters.dueAfter.toISOString();
    }
    if (filters.searchText !== undefined) {
      query['search'] = filters.searchText;
    }

    return query;
  }

  // ✅ Type-safe property accessor with keyof constraint
  getTaskProperty<K extends keyof Task>(task: Task, propertyName: K): Task[K] {
    return task[propertyName];
  }

  // ✅ Clear cache method
  clearCache(): void {
    this.cache.clear();
  }

  // ✅ Get cache statistics
  getCacheStats(): { size: number; keys: ReadonlyArray<string> } {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys()),
    };
  }
}

// ✅ Factory function with explicit return type and config
export function createTaskService(
  config?: Partial<TaskServiceConfig>
): TaskService {
  return new TaskService(config);
}

// ✅ Utility object with fully typed methods
export const taskUtils = {
  isOverdue(task: Task): boolean {
    if (task.dueDate === null || task.status === TaskStatus.Done) {
      return false;
    }
    return task.dueDate < new Date();
  },

  calculateProgress(tasks: ReadonlyArray<Task>): number {
    if (tasks.length === 0) return 0;
    const completed = tasks.filter((t) => t.status === TaskStatus.Done).length;
    return (completed / tasks.length) * 100;
  },

  groupByStatus(
    tasks: ReadonlyArray<Task>
  ): ReadonlyMap<TaskStatus, ReadonlyArray<Task>> {
    const groups = new Map<TaskStatus, Task[]>();

    for (const task of tasks) {
      const existing = groups.get(task.status) ?? [];
      groups.set(task.status, [...existing, task]);
    }

    return groups;
  },

  groupByPriority(
    tasks: ReadonlyArray<Task>
  ): ReadonlyMap<TaskPriority, ReadonlyArray<Task>> {
    const groups = new Map<TaskPriority, Task[]>();

    for (const task of tasks) {
      const existing = groups.get(task.priority) ?? [];
      groups.set(task.priority, [...existing, task]);
    }

    return groups;
  },

  filterByDateRange(
    tasks: ReadonlyArray<Task>,
    startDate: Date,
    endDate: Date
  ): ReadonlyArray<Task> {
    return tasks.filter(
      (task) =>
        task.dueDate !== null &&
        task.dueDate >= startDate &&
        task.dueDate <= endDate
    );
  },

  sortByPriority(tasks: ReadonlyArray<Task>): ReadonlyArray<Task> {
    return [...tasks].sort((a, b) => b.priority - a.priority);
  },

  sortByDueDate(tasks: ReadonlyArray<Task>): ReadonlyArray<Task> {
    return [...tasks].sort((a, b) => {
      if (a.dueDate === null) return 1;
      if (b.dueDate === null) return -1;
      return a.dueDate.getTime() - b.dueDate.getTime();
    });
  },
} as const;
