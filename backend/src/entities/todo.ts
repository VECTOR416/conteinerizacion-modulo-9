export class TodoEntity{
    constructor(
        public id: number,
        public text: string,
        public completed: boolean
    ){}
}