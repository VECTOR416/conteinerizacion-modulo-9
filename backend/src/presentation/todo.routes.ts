import { Router } from "express"
import { TodoController } from "./"



export class TodoRoutes{
    static get routes(): Router{

        const router = Router()
        const todoController = new TodoController()
        
        router.post('/', todoController.insertarTodo)
        router.get('/', todoController.listarTodos)
        router.put('/:id', todoController.modificarCompletado)
        router.delete('/:id', todoController.eliminarTodo)

        return router
    }
}