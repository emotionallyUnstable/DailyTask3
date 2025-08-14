import './App.css'
import { Routes, Route } from "react-router"

import HomePage from './Components/HomePage'
import BaseToDo from './Components/BaseToDo'
import OptionalToDo from './Components/OptionalToDo'

function App() {
  

  return (
    <>
    <Routes>
      <Route path='/' element={<HomePage/>} />
      <Route path='/maintask' element={<BaseToDo/>} />
      <Route path='/optionaltask' element={<OptionalToDo/>} />
    </Routes>
      
    </>
  )
}

export default App
