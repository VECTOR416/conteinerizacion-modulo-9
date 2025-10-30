export interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

export interface UpdateTodo {
    completed?: boolean;
}

export type CreateTodo = Pick<Todo, "text" | "completed">

