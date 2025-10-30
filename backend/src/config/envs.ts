import 'dotenv/config';
import { get } from 'env-var' 

export const envs = {
    PORT: get('PORT').required().asPortNumber(),
    FRONTEND_URL: get('FRONTEND_URL').required().asString(),
}