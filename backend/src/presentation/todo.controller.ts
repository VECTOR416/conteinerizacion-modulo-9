import { Request, Response } from "express"
import { TodoModel } from "../models"


export class TodoController {
    insertarTodo = async (req: Request, res: Response) => {
        let { text = '', completed = false } = req.body
        new TodoModel().crearTodo({ text, completed })
            .then(data => res.json(data))
            .catch(error => res.status(502).json(error))
    }

    modificarCompletado = async (req: Request, res: Response) => {
        let id = req.params.id ?? 0
        let { text, completed } = req.body

        new TodoModel().modificarCompletado(+id, { completed, text })
            .then(data => res.json(data))
            .catch(error => res.status(502).json(error))
    }

    eliminarTodo = async (req: Request, res: Response) => {
        let id = req.params.id ?? 0
        new TodoModel().eliminarTodo(+id)
            .then(data => res.json(data))
            .catch(error => res.status(502).json(error))
    }

    listarTodos = async (req: Request, res: Response) => {
        new TodoModel().obtenerTodos()
            .then(data => res.json(data))
            .catch(error =>  res.status(502).json(error))
    }
}