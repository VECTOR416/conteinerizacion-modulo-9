import React, { useEffect, useReducer, useState } from 'react'
import { getTasksInitialState, taskReducer } from '../reducer/tasksReducer';
import { updateTodoAction } from '../actions/update-todo.action';
import { deleteTodoAction } from '../actions/delete-todo.action';
import { createTodoAction } from '../actions/create-todo.action';
import { getTodoListAction } from '../actions/get-todo-list.action';

export const UseTaskPage = () => {
    const [state, dispatch] = useReducer(taskReducer, getTasksInitialState())

    useEffect(() => {
        getTodoListAction()
            .then(todos => dispatch({ type: 'SET_TODOS', payload: todos }))
    }, [])


    const [inputValue, setInputValue] = useState('');

    useEffect(() => {
        localStorage.setItem('task-state', JSON.stringify(state))
    }, [state])

    const addTodo = () => {
        if (inputValue.length === 0) return
        createTodoAction({ text: inputValue, completed: false })
            .then(todo => {
                dispatch({ type: 'ADD_TODO', payload: todo })
                setInputValue('')
            })
    };

    const toggleTodo = async (id: number, completed: boolean) => {
        updateTodoAction({ completed: !completed }, id)
            .then(todo => dispatch({ type: 'TOGGLE_TODO', payload: todo.id }))
    };

    const deleteTodo = (id: number) => {
        deleteTodoAction(id)
            .then(todo => dispatch({ type: 'DELETE_TODO', payload: todo.id }))
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            addTodo()
        }
    };

    const { todos, completed: completedCount, length: totalCount } = state

    return {
        //*STATES
        inputValue,
        totalCount,
        completedCount,
        todos,

        //*METHODS
        addTodo,
        toggleTodo,
        deleteTodo,
        handleKeyPress,
        setInputValue
    }
}
