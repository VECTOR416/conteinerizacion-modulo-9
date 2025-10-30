import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { TasksPage } from "./todo-list/TaskPage"

const queryClient = new QueryClient()

export const MainApp = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <TasksPage />
            <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
    )
}
