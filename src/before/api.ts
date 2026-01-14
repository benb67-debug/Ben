/**
 * WEAK TYPING EXAMPLES - API Layer
 * Missing proper type annotations and error handling types
 */

import { Task, User, Project, ApiResponse } from './models';

// ❌ No return type annotation
export async function fetchTasks(filters?) {
  const response = await fetch('/api/tasks');
  const data = await response.json();
  return data; // What shape is this data?
}

// ❌ Parameter types missing
export async function createTask(taskData) {
  const response = await fetch('/api/tasks', {
    method: 'POST',
    body: JSON.stringify(taskData),
  });
  return response.json(); // Unknown return type
}

// ❌ Function that accepts 'any' and returns 'any'
export async function updateTask(id: any, updates: any): Promise<any> {
  const response = await fetch(`/api/tasks/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(updates),
  });
  return response.json();
}

// ❌ No error handling types
export async function deleteTask(id) {
  try {
    const response = await fetch(`/api/tasks/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  } catch (error) {
    // Error type is 'any' by default
    console.error(error);
    throw error;
  }
}

// ❌ Generic function without type parameters
export async function fetchResource(endpoint, options?) {
  const response = await fetch(endpoint, options);
  if (!response.ok) {
    throw new Error('Request failed');
  }
  return response.json();
}

// ❌ Callback types not specified
export function subscribeToUpdates(taskId: number, callback) {
  // callback could be anything!
  setInterval(() => {
    fetchTasks().then(callback);
  }, 5000);
}

// ❌ Return type inference fails here
export function transformResponse(response: ApiResponse) {
  if (response.error) {
    return { error: response.error };
  }
  return response.data; // Could be anything
}

// ❌ Missing null/undefined handling in types
export async function getUserById(id: number) {
  const response = await fetch(`/api/users/${id}`);
  const user = await response.json();
  return user; // Might be null, but type doesn't reflect this
}

// ❌ Object literal without proper type
export const apiClient = {
  baseURL: 'https://api.example.com',
  timeout: 5000,
  // Methods have no type signatures
  get(endpoint) {
    return fetch(this.baseURL + endpoint);
  },
  post(endpoint, data) {
    return fetch(this.baseURL + endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};
