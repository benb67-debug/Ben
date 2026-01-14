/**
 * STRONG TYPING EXAMPLES
 * This file demonstrates TypeScript best practices for type safety
 */

// ✅ Specific ID types prevent mixing different entity IDs
export type UserId = string & { readonly __brand: 'UserId' };
export type TaskId = string & { readonly __brand: 'TaskId' };
export type ProjectId = string & { readonly __brand: 'ProjectId' };

// ✅ Type guard functions for branded types
export function createUserId(id: string): UserId {
  return id as UserId;
}

export function createTaskId(id: string): TaskId {
  return id as TaskId;
}

export function createProjectId(id: string): ProjectId {
  return id as ProjectId;
}

// ✅ Strongly-typed enums for status values
export enum TaskStatus {
  Pending = 'pending',
  InProgress = 'in-progress',
  Done = 'done',
  Cancelled = 'cancelled',
}

// ✅ Const enum for priority (inlined at compile time)
export const enum TaskPriority {
  Low = 1,
  Medium = 2,
  High = 3,
  Critical = 4,
}

// ✅ Structured user preferences with specific types
export interface UserPreferences {
  readonly theme: 'light' | 'dark' | 'auto';
  readonly notifications: {
    readonly email: boolean;
    readonly push: boolean;
    readonly frequency: 'immediate' | 'daily' | 'weekly';
  };
  readonly timezone: string;
  readonly language: string;
}

// ✅ Metadata with proper structure using Record type
export interface UserMetadata {
  readonly createdAt: Date;
  readonly lastLoginAt: Date;
  readonly loginCount: number;
  readonly customFields: Readonly<Record<string, string | number | boolean>>;
}

// ✅ Well-typed User interface
export interface User {
  readonly id: UserId;
  readonly name: string;
  readonly email: string;
  readonly preferences: UserPreferences;
  readonly metadata: UserMetadata;
}

// ✅ Comprehensive Task interface with no 'any' types
export interface Task {
  readonly id: TaskId;
  readonly title: string;
  readonly description: string;
  readonly status: TaskStatus;
  readonly priority: TaskPriority;
  readonly assignee: User | null; // Explicit null handling
  readonly tags: ReadonlyArray<string>; // Immutable array
  readonly dueDate: Date | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

// ✅ Separate type for task creation (some fields not required/provided)
export type CreateTaskInput = Omit<Task, 'id' | 'createdAt' | 'updatedAt'> & {
  readonly dueDate?: Date | null;
  readonly tags?: ReadonlyArray<string>;
};

// ✅ Partial update type
export type UpdateTaskInput = Partial<Omit<Task, 'id' | 'createdAt'>>;

// ✅ Project with proper Map type for tasks
export interface Project {
  readonly id: ProjectId;
  readonly name: string;
  readonly description: string;
  readonly tasks: ReadonlyMap<TaskId, Task>;
  readonly owner: User;
  readonly members: ReadonlyArray<User>;
  readonly settings: ProjectSettings;
}

// ✅ Well-defined settings interface
export interface ProjectSettings {
  readonly isPublic: boolean;
  readonly allowGuestAccess: boolean;
  readonly defaultTaskStatus: TaskStatus;
  readonly autoArchiveDays: number | null;
}

// ✅ Discriminated union for API responses
export type ApiResponse<T> =
  | { readonly success: true; readonly data: T; readonly timestamp: Date }
  | { readonly success: false; readonly error: ApiError; readonly timestamp: Date };

// ✅ Structured error types
export interface ApiError {
  readonly code: ErrorCode;
  readonly message: string;
  readonly details?: Readonly<Record<string, unknown>>;
}

export enum ErrorCode {
  NotFound = 'NOT_FOUND',
  Unauthorized = 'UNAUTHORIZED',
  ValidationError = 'VALIDATION_ERROR',
  ServerError = 'SERVER_ERROR',
  NetworkError = 'NETWORK_ERROR',
}

// ✅ Result type with discriminated union
export type Result<T, E = Error> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

// ✅ Strongly-typed configuration with readonly properties
export interface Config {
  readonly apiEndpoint: string;
  readonly timeout: number;
  readonly retryAttempts: number;
  readonly maxConcurrentRequests: number;
}

// ✅ Type-safe filter interface using mapped types
export type TaskFilters = {
  readonly status?: TaskStatus | ReadonlyArray<TaskStatus>;
  readonly priority?: TaskPriority | ReadonlyArray<TaskPriority>;
  readonly assignee?: UserId | ReadonlyArray<UserId>;
  readonly tags?: ReadonlyArray<string>;
  readonly dueBefore?: Date;
  readonly dueAfter?: Date;
  readonly searchText?: string;
};

// ✅ Pagination types
export interface PaginationParams {
  readonly page: number;
  readonly limit: number;
  readonly sortBy?: keyof Task;
  readonly sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  readonly items: ReadonlyArray<T>;
  readonly total: number;
  readonly page: number;
  readonly pageSize: number;
  readonly hasMore: boolean;
}

// ✅ Type guard functions
export function isTask(value: unknown): value is Task {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'title' in value &&
    'status' in value &&
    Object.values(TaskStatus).includes((value as Task).status)
  );
}

export function isUser(value: unknown): value is User {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'name' in value &&
    'email' in value
  );
}

// ✅ Utility type for making properties optional
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

// ✅ Utility type for making properties required
export type Required<T, K extends keyof T> = T & { [P in K]-?: T[P] };

// ✅ Deep readonly type
export type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};
