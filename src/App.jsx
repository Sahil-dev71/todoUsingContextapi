import { useState } from 'react'
import './App.css'
import { Provider } from 'react-redux'
import { todoSlicer } from './app/todoStore'
import AddTodo from './components/AddTodo'
import Todos from './components/Todos'

function App() {
  

  return (
   <Provider store={todoSlicer} >
    <AddTodo/>
    <Todos/>
   </Provider>
  )
}

export default App
