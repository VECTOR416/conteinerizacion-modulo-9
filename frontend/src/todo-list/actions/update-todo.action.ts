import { todoApi } from "../api/todo.api"
import type { Todo, UpdateTodo } from "../interfaces/todo"


export const updateTodoAction = async(updateTodo: UpdateTodo, idTodo: number) => {
    const { data } = await todoApi.put<Todo>(
        `/${ idTodo }`, 
        updateTodo
    )
    return data
}