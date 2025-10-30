import { Router } from "express";
import { TodoRoutes } from ".";

export class AppRoutes {
    static get routes(): Router {

        const router = Router();
        router.use('/api/v1/todo',TodoRoutes.routes);
        return router;
    }
}