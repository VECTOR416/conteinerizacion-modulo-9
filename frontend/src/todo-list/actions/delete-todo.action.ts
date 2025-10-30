import { todoApi } from "../api/todo.api"
import type { Todo } from "../interfaces/todo"


export const deleteTodoAction = async( idTodo: number ) => {
    const { data } = await todoApi.delete<Todo>(`/${ idTodo }`)
    return data
}