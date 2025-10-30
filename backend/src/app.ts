import { envs } from './config';
import { AppRoutes } from './presentation';
import { Server } from './presentation/server';

(() => {
    main();
})();

async function main() {
    try {
        new Server({
            port: envs.PORT,
            routes: AppRoutes.routes,
            frontendUrl: envs.FRONTEND_URL
        }).start();
    } catch (error) {
        throw new Error('Error al iniciar el servidor')
    }  
}