import type { Todo } from "./todo"

export interface TaskState {
    todos: Todo[]
    length: number
    completed: number
    pending: number
}