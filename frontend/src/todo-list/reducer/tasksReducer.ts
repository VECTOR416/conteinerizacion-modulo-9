
import type { TaskState } from "../interfaces/taskState";
import type { Todo } from "../interfaces/todo";

export type TaskAction =
    | { type: 'ADD_TODO', payload: Todo }
    | { type: 'TOGGLE_TODO', payload: number }
    | { type: 'DELETE_TODO', payload: number }
    | { type: 'SET_TODOS', payload: Todo[] }

export const getTasksInitialState = (): TaskState => {
    return {
        todos: [],
        completed: 0,
        pending: 0,
        length: 0
    }
}

export const taskReducer = (state: TaskState, action: TaskAction): TaskState => {

    switch (action.type) {
        case 'ADD_TODO': {
            const newTodo: Todo = {
                id: action.payload.id,
                text: action.payload.text.trim(),
                completed: false
            }
            return {
                ...state,
                todos: [...state.todos, newTodo],
                length: state.todos.length + 1,
                pending: state.pending + 1
            }
        }
        case 'DELETE_TODO': {
            const currentTodos = state.todos.filter(todo => todo.id !== action.payload)
            return {
                ...state,
                todos: currentTodos,
                length: currentTodos.length,
                completed: currentTodos.filter(todo => todo.completed).length,
                pending: currentTodos.filter(todo => !todo.completed).length
            }
        }
        case 'TOGGLE_TODO': {
            const updatedTodos = state.todos.map(todo => {
                if (todo.id === action.payload)
                    return {
                        ...todo, completed: !todo.completed
                    }
                return todo
            })

            return {
                ...state,
                todos: updatedTodos,
                completed: updatedTodos.filter(todo => todo.completed).length,
                pending: updatedTodos.filter(todo => !todo.completed).length
            }
        }
        case 'SET_TODOS': {
            return {
                ...state,
                todos: action.payload,
                length: action.payload.length,
                completed: action.payload.filter(todo => todo.completed).length,
                pending: action.payload.filter(todo => !todo.completed).length
            }
        }
        default:
            return state
    }
}
