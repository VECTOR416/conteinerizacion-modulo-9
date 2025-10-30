import axios  from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL

export const todoApi = axios.create({
    baseURL: `${ BASE_URL }/api/v1/todo`,
})