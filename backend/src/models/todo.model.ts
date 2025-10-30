import { todo } from "node:test"
import { PrismaAdapter } from "../config"
import { TodoEntity } from "../entities"

interface Todo {
    text: any,
    completed: any
}


export class TodoModel {

    async crearTodo(todo: Todo): Promise<TodoEntity>{
        try {
            const prisma = PrismaAdapter.crearConexion()
            const todoBD = await prisma.todo.create({
                data: todo
            })
            return todoBD
        } catch (error) {
            throw new Error()
        }
    }

    async obtenerTodo(idTodo: number): Promise<TodoEntity | null> {
        try {
            const prisma = PrismaAdapter.crearConexion()
            const todo = await prisma.todo.findFirst({
                where: { id: idTodo }
            })
            return todo
        } catch (error) {
            throw new Error()
        }
    }

    async obtenerTodos(): Promise<TodoEntity[]> {
        const prisma = PrismaAdapter.crearConexion()
        const todos = await prisma.todo.findMany({
            orderBy: {id: "asc"}
        })
        return todos
    }

    async modificarCompletado(idTodo: number, todoDto: Todo): Promise<Todo> {
        try {
            const prisma = PrismaAdapter.crearConexion()
            const todoBD = await this.obtenerTodo(idTodo)
            if(!todoBD) throw new Error()
            const todo = await prisma.todo.update({
                data: {
                    text: todoDto.text ?? todoBD.text,
                    completed: todoDto.completed 
                },
                where: { id: idTodo }
            })
            return todo
        } catch (error) {
            throw new Error()
        }
    }

    async eliminarTodo( idTodo: number ): Promise<Todo>{
        try {
            const prisma = PrismaAdapter.crearConexion()
            const todo = await prisma.todo.delete({
                where: { id: idTodo }
            })
            return todo
        } catch (error) {
            throw new Error()
        }
    }
}