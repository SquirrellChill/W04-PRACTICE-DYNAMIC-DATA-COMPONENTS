import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
const TaskItem = () => <li>Individual Task</li>;
const TaskContainer = () => {
  return(
    <fieldset>
      <legend>My List</legend>
      {/* Render 3 taskItem  */}
      <TaskItem/>
      <TaskItem/>
      <TaskItem/>
    </fieldset>
  )
}

function App() {
  return <TaskContainer />
  }

export default App
