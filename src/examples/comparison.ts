/**
 * SIDE-BY-SIDE COMPARISON
 * This file demonstrates the practical differences between weak and strong typing
 */

// ============================================================================
// EXAMPLE 1: Function Parameter Types
// ============================================================================

// ❌ BEFORE: Weak - parameters accept anything
function processTaskBefore(task, callback?) {
  if (callback) {
    callback(task);
  }
  return task.title.toUpperCase(); // Runtime error if task.title doesn't exist!
}

// ✅ AFTER: Strong - explicit types catch errors at compile time
import { Task } from '../after/models';
type TaskCallback = (task: Task) => void;

function processTaskAfter(task: Task, callback?: TaskCallback): string {
  if (callback) {
    callback(task);
  }
  return task.title.toUpperCase(); // TypeScript guarantees title exists
}

// ============================================================================
// EXAMPLE 2: Return Types
// ============================================================================

// ❌ BEFORE: Return type unclear - could be Task, null, or undefined
async function findTaskBefore(id) {
  const response = await fetch(`/api/tasks/${id}`);
  return response.json(); // What type is this?
}

// ✅ AFTER: Explicit return type documents intent
import { TaskId, ApiResponse } from '../after/models';

async function findTaskAfter(id: TaskId): Promise<ApiResponse<Task | null>> {
  const response = await fetch(`/api/tasks/${id}`);
  const data = (await response.json()) as Task | null;
  return {
    success: true,
    data,
    timestamp: new Date(),
  };
}

// ============================================================================
// EXAMPLE 3: Discriminated Unions
// ============================================================================

// ❌ BEFORE: Need to check both properties
interface ResultBefore {
  success: boolean;
  value: any;
  error: any;
}

function handleResultBefore(result: ResultBefore) {
  if (result.success) {
    console.log(result.value); // Could still be undefined!
    console.log(result.error); // TypeScript doesn't know this is undefined
  }
}

// ✅ AFTER: Discriminated union provides type narrowing
import { Result } from '../after/models';

function handleResultAfter<T>(result: Result<T, string>): T | null {
  if (result.ok) {
    // TypeScript knows result.value exists and result.error doesn't
    return result.value;
  } else {
    // TypeScript knows result.error exists and result.value doesn't
    console.error(result.error);
    return null;
  }
}

// ============================================================================
// EXAMPLE 4: Enums vs Strings
// ============================================================================

// ❌ BEFORE: String literals allow typos
interface TaskBefore {
  status: string; // Could be "done", "Done", "DONE", "complete", anything!
}

function updateStatusBefore(task: TaskBefore, newStatus: string) {
  task.status = newStatus; // No validation!
}

// Usage - typo won't be caught:
// updateStatusBefore(task, "donee"); // Oops!

// ✅ AFTER: Enum constrains values
import { TaskStatus } from '../after/models';

interface TaskAfter {
  readonly status: TaskStatus;
}

function updateStatusAfter(task: TaskAfter, newStatus: TaskStatus): TaskAfter {
  return { ...task, status: newStatus }; // Can only use valid enum values
}

// Usage - typo is caught at compile time:
// updateStatusAfter(task, "donee"); // TypeScript error!
// updateStatusAfter(task, TaskStatus.Done); // Correct!

// ============================================================================
// EXAMPLE 5: Generic Functions
// ============================================================================

// ❌ BEFORE: No type safety in transformations
function mapArrayBefore(array: any[], fn) {
  return array.map(fn);
}

const resultBefore = mapArrayBefore([1, 2, 3], (x) => x.toString());
// resultBefore type is any[] - no type information preserved!

// ✅ AFTER: Generics preserve type information
function mapArrayAfter<T, U>(
  array: ReadonlyArray<T>,
  fn: (item: T) => U
): ReadonlyArray<U> {
  return array.map(fn);
}

const resultAfter = mapArrayAfter([1, 2, 3], (x) => x.toString());
// resultAfter type is ReadonlyArray<string> - fully typed!

// ============================================================================
// EXAMPLE 6: Null Handling
// ============================================================================

// ❌ BEFORE: Doesn't handle null cases
function getUserNameBefore(user): string {
  return user.name; // Crashes if user is null!
}

// ✅ AFTER: Explicit null handling
import { User } from '../after/models';

function getUserNameAfter(user: User | null): string {
  return user?.name ?? 'Anonymous'; // Safe navigation with fallback
}

// ============================================================================
// EXAMPLE 7: Type Guards
// ============================================================================

// ❌ BEFORE: Boolean check doesn't narrow types
function isDefined(value: any): boolean {
  return value !== null && value !== undefined;
}

function useBefore(value: string | null) {
  if (isDefined(value)) {
    // TypeScript still thinks value might be null!
    value.toUpperCase(); // Error: Object is possibly 'null'
  }
}

// ✅ AFTER: Type guard properly narrows types
function isDefinedAfter<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

function useAfter(value: string | null) {
  if (isDefinedAfter(value)) {
    // TypeScript knows value is definitely string here!
    value.toUpperCase(); // No error!
  }
}

// ============================================================================
// EXAMPLE 8: Readonly Properties
// ============================================================================

// ❌ BEFORE: Objects can be mutated anywhere
interface ConfigBefore {
  apiEndpoint: string;
  timeout: number;
}

function useBefore2(config: ConfigBefore) {
  config.apiEndpoint = 'https://evil.com'; // Oops! Unexpected mutation
}

// ✅ AFTER: Readonly prevents accidental mutations
interface ConfigAfter {
  readonly apiEndpoint: string;
  readonly timeout: number;
}

function useAfter2(config: ConfigAfter) {
  // config.apiEndpoint = 'https://evil.com'; // TypeScript error!
  // Must create new object instead:
  const newConfig = { ...config, apiEndpoint: 'https://new.com' };
}

// ============================================================================
// EXAMPLE 9: Branded Types (Nominal Typing)
// ============================================================================

// ❌ BEFORE: Can accidentally mix up IDs
function assignTaskBefore(taskId: string, userId: string) {
  // ...
}

const task = 'task-123';
const user = 'user-456';
assignTaskBefore(user, task); // Wrong order! But TypeScript allows it

// ✅ AFTER: Branded types prevent mixing different ID types
function assignTaskAfter(taskId: TaskId, userId: import('../after/models').UserId) {
  // ...
}

import { createTaskId, createUserId } from '../after/models';
const taskAfter = createTaskId('task-123');
const userAfter = createUserId('user-456');
// assignTaskAfter(userAfter, taskAfter); // TypeScript error!
assignTaskAfter(taskAfter, userAfter); // Correct order enforced!

// ============================================================================
// EXAMPLE 10: Exhaustiveness Checking
// ============================================================================

// ❌ BEFORE: Missing cases not caught
function getStatusColorBefore(status: string): string {
  switch (status) {
    case 'pending':
      return 'yellow';
    case 'done':
      return 'green';
    // Missing 'in-progress' and 'cancelled' - no error!
  }
  return 'gray';
}

// ✅ AFTER: Compiler enforces handling all cases
function getStatusColorAfter(status: TaskStatus): string {
  switch (status) {
    case TaskStatus.Pending:
      return 'yellow';
    case TaskStatus.InProgress:
      return 'blue';
    case TaskStatus.Done:
      return 'green';
    case TaskStatus.Cancelled:
      return 'red';
    default:
      // Exhaustiveness check - error if we miss a case!
      const _exhaustive: never = status;
      return _exhaustive;
  }
}

// ============================================================================
// THE IMPACT
// ============================================================================

/**
 * With strong typing:
 *
 * 1. ✅ Catch errors at compile time, not runtime
 * 2. ✅ Better IDE autocomplete and IntelliSense
 * 3. ✅ Self-documenting code - types show intent
 * 4. ✅ Safe refactoring - compiler catches breaking changes
 * 5. ✅ Reduced need for unit tests on type-related bugs
 * 6. ✅ Better collaboration - types communicate contracts
 * 7. ✅ Prevents entire classes of bugs (null refs, wrong types, etc.)
 * 8. ✅ Makes code more maintainable and scalable
 *
 * The cost? A bit more upfront typing (pun intended).
 * The benefit? Massive reduction in runtime errors and debugging time.
 *
 * This is the ultrathink way - invest in quality now, reap rewards forever.
 */
