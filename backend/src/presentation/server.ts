import express, { Router } from 'express';
import cors from 'cors';

interface Options {
    port?: number,
    routes: Router,
    frontendUrl: string 
}


export class Server {

    public readonly app = express();
    private readonly port: number;
    private readonly routes: Router
    private readonly frontendUrl: string

    constructor(options: Options) {

        const { port = 3000, routes, frontendUrl = 'http://localhost:4200'} = options;
        this.frontendUrl = frontendUrl
        this.port = port;
        this.routes = routes;
    }

    async start() {
        this.app.use(cors({
            origin: this.frontendUrl, 
            methods: "GET,POST,PUT,DELETE",
            allowedHeaders: "Content-Type,Authorization",
        }))
        this.app.use(express.json())
        this.app.use(express.urlencoded({ extended: true }))
        this.app.use(this.routes);
        this.app.listen(this.port, () => {
            console.log(`Servidor ejecutandose en el puerto ${this.port}`)
        });
    }
}