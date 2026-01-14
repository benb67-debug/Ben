/**
 * WEAK TYPING EXAMPLES
 * This file demonstrates common typing pitfalls in TypeScript
 */

// ❌ Using 'any' - loses all type safety
export interface User {
  id: any;
  name: string;
  email: string;
  preferences: any;
  metadata: any;
}

// ❌ Missing types for enum-like values
export interface Task {
  id: number;
  title: string;
  description: string;
  status: string; // Could be anything! "pending", "done", "in-progress", or even "banana"
  priority: number; // No constraints on the number
  assignee: any; // Could be User, string, number, or null
  tags: any[]; // Array of... what exactly?
  dueDate: any; // Date? string? timestamp? Who knows!
  createdAt: string;
  updatedAt: string;
}

// ❌ Loose object without proper structure
export interface Project {
  id: number;
  name: string;
  tasks: any; // Array? Map? Object?
  owner: any;
  settings: object; // Too vague - what properties does it have?
}

// ❌ No validation or type safety for API responses
export interface ApiResponse {
  data: any;
  error: any;
  status: number;
}

// ❌ Missing discriminated union for different result types
export type Result = {
  success: boolean;
  value: any;
  error: any;
};

// ❌ No readonly modifiers where data shouldn't change
export interface Config {
  apiEndpoint: string;
  timeout: number;
  retryAttempts: number;
}

// ❌ Implicit index signature without proper typing
export interface TaskFilters {
  [key: string]: any;
}
