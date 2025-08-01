import {configureStore} from '@reduxjs/toolkit'
import todoReducer from '../features/todoSlice'
export const todoSlicer=configureStore({
    reducer:todoReducer
});