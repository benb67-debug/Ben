/**
 * STRONG TYPING EXAMPLES - API Layer
 * Fully typed API functions with proper error handling
 */

import {
  Task,
  TaskId,
  User,
  UserId,
  Project,
  ProjectId,
  CreateTaskInput,
  UpdateTaskInput,
  TaskFilters,
  PaginationParams,
  PaginatedResponse,
  ApiResponse,
  ApiError,
  ErrorCode,
  Result,
} from './models';

// ✅ Type-safe HTTP client configuration
interface RequestConfig {
  readonly method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  readonly headers?: Readonly<Record<string, string>>;
  readonly body?: unknown;
  readonly timeout?: number;
}

// ✅ Properly typed fetch wrapper with generics
async function request<T>(url: string, config: RequestConfig): Promise<ApiResponse<T>> {
  const timestamp = new Date();

  try {
    const response = await fetch(url, {
      method: config.method,
      headers: {
        'Content-Type': 'application/json',
        ...config.headers,
      },
      body: config.body ? JSON.stringify(config.body) : undefined,
      signal: config.timeout ? AbortSignal.timeout(config.timeout) : undefined,
    });

    if (!response.ok) {
      const error: ApiError = {
        code: mapHttpStatusToErrorCode(response.status),
        message: `HTTP ${response.status}: ${response.statusText}`,
      };
      return { success: false, error, timestamp };
    }

    const data = (await response.json()) as T;
    return { success: true, data, timestamp };
  } catch (error) {
    const apiError: ApiError = {
      code: ErrorCode.NetworkError,
      message: error instanceof Error ? error.message : 'Unknown error',
      details: error instanceof Error ? { stack: error.stack } : undefined,
    };
    return { success: false, error: apiError, timestamp };
  }
}

// ✅ Helper function with explicit return type
function mapHttpStatusToErrorCode(status: number): ErrorCode {
  if (status === 404) return ErrorCode.NotFound;
  if (status === 401 || status === 403) return ErrorCode.Unauthorized;
  if (status >= 400 && status < 500) return ErrorCode.ValidationError;
  return ErrorCode.ServerError;
}

// ✅ Fully typed task fetching with filters
export async function fetchTasks(
  filters?: TaskFilters,
  pagination?: PaginationParams
): Promise<ApiResponse<PaginatedResponse<Task>>> {
  const queryParams = new URLSearchParams();

  if (filters) {
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, String(value));
      }
    });
  }

  if (pagination) {
    queryParams.append('page', String(pagination.page));
    queryParams.append('limit', String(pagination.limit));
    if (pagination.sortBy) queryParams.append('sortBy', pagination.sortBy);
    if (pagination.sortOrder) queryParams.append('sortOrder', pagination.sortOrder);
  }

  return request<PaginatedResponse<Task>>(`/api/tasks?${queryParams}`, {
    method: 'GET',
  });
}

// ✅ Task creation with proper input/output types
export async function createTask(
  taskData: CreateTaskInput
): Promise<ApiResponse<Task>> {
  return request<Task>('/api/tasks', {
    method: 'POST',
    body: taskData,
  });
}

// ✅ Update with branded ID type and partial updates
export async function updateTask(
  id: TaskId,
  updates: UpdateTaskInput
): Promise<ApiResponse<Task>> {
  return request<Task>(`/api/tasks/${id}`, {
    method: 'PATCH',
    body: updates,
  });
}

// ✅ Delete with void return type when no data returned
export async function deleteTask(id: TaskId): Promise<ApiResponse<void>> {
  return request<void>(`/api/tasks/${id}`, {
    method: 'DELETE',
  });
}

// ✅ Generic resource fetcher with proper type parameters
export async function fetchResource<T>(
  endpoint: string,
  options?: Omit<RequestConfig, 'method'>
): Promise<ApiResponse<T>> {
  return request<T>(endpoint, {
    method: 'GET',
    ...options,
  });
}

// ✅ Strongly-typed callback function
export type TaskUpdateCallback = (task: Task) => void;

// ✅ Subscription with proper callback type and cleanup
export function subscribeToUpdates(
  taskId: TaskId,
  callback: TaskUpdateCallback
): () => void {
  const intervalId = setInterval(async () => {
    const response = await request<Task>(`/api/tasks/${taskId}`, {
      method: 'GET',
    });

    if (response.success) {
      callback(response.data);
    }
  }, 5000);

  // Return cleanup function
  return () => clearInterval(intervalId);
}

// ✅ Response transformation with proper return type
export function transformResponse<T>(
  response: ApiResponse<T>
): Result<T, ApiError> {
  if (response.success) {
    return { ok: true, value: response.data };
  }
  return { ok: false, error: response.error };
}

// ✅ Nullable user fetch with explicit typing
export async function getUserById(
  id: UserId
): Promise<ApiResponse<User | null>> {
  const response = await request<User | null>(`/api/users/${id}`, {
    method: 'GET',
  });

  return response;
}

// ✅ API client class with full type safety
export class ApiClient {
  constructor(
    private readonly baseURL: string,
    private readonly timeout: number = 5000,
    private readonly defaultHeaders: Readonly<Record<string, string>> = {}
  ) {}

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return request<T>(this.baseURL + endpoint, {
      method: 'GET',
      headers: this.defaultHeaders,
      timeout: this.timeout,
    });
  }

  async post<T, B = unknown>(
    endpoint: string,
    body: B
  ): Promise<ApiResponse<T>> {
    return request<T>(this.baseURL + endpoint, {
      method: 'POST',
      headers: this.defaultHeaders,
      body,
      timeout: this.timeout,
    });
  }

  async patch<T, B = unknown>(
    endpoint: string,
    body: B
  ): Promise<ApiResponse<T>> {
    return request<T>(this.baseURL + endpoint, {
      method: 'PATCH',
      headers: this.defaultHeaders,
      body,
      timeout: this.timeout,
    });
  }

  async delete<T = void>(endpoint: string): Promise<ApiResponse<T>> {
    return request<T>(this.baseURL + endpoint, {
      method: 'DELETE',
      headers: this.defaultHeaders,
      timeout: this.timeout,
    });
  }

  // ✅ Method to create a new client with additional headers
  withHeaders(
    headers: Readonly<Record<string, string>>
  ): ApiClient {
    return new ApiClient(this.baseURL, this.timeout, {
      ...this.defaultHeaders,
      ...headers,
    });
  }
}

// ✅ Factory function with explicit return type
export function createApiClient(
  baseURL: string,
  config?: { timeout?: number; headers?: Record<string, string> }
): ApiClient {
  return new ApiClient(
    baseURL,
    config?.timeout,
    config?.headers
  );
}

// ✅ Batch operations with proper typing
export async function batchFetch<T>(
  endpoints: ReadonlyArray<string>
): Promise<ReadonlyArray<ApiResponse<T>>> {
  const requests = endpoints.map((endpoint) =>
    request<T>(endpoint, { method: 'GET' })
  );
  return Promise.all(requests);
}

// ✅ Type-safe retry with generics
export async function withRetry<T>(
  fn: () => Promise<ApiResponse<T>>,
  maxAttempts: number = 3,
  delayMs: number = 1000
): Promise<ApiResponse<T>> {
  let lastResponse: ApiResponse<T> | undefined;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    lastResponse = await fn();

    if (lastResponse.success) {
      return lastResponse;
    }

    // Don't retry on validation errors or unauthorized
    if (
      lastResponse.error.code === ErrorCode.ValidationError ||
      lastResponse.error.code === ErrorCode.Unauthorized
    ) {
      return lastResponse;
    }

    if (attempt < maxAttempts) {
      await new Promise((resolve) => setTimeout(resolve, delayMs * attempt));
    }
  }

  return lastResponse!;
}
