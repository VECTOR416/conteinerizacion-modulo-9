import { todoApi } from "../api/todo.api"
import type { Todo } from "../interfaces/todo"

export const getTodoListAction = async() => {
    const { data } = await todoApi.get<Todo[]>('/')
    console.log('Se llamo la funcion')
    return data
}