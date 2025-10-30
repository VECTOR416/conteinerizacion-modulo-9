import { todoApi } from "../api/todo.api"
import type { CreateTodo, Todo } from "../interfaces/todo"


export const createTodoAction = async(createTodo: CreateTodo) => {
    const { data } = await todoApi.post<Todo>(
        "/", 
        createTodo
    )
    return data
}