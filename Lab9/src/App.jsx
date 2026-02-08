import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function TaskList({ tasks}){
  return(
    <ul>
      {tasks.map((task, index) => (
        <li key={index}>{task}</li>
      ))}
    </ul>
  );
}

function EmptyMessage(){
  return <p>No tasks available. Please add a task</p>;
}

function App() {
  const tasks = [];

  return (
    <div>
      {/* 2. Logic: If length is 0, render EmptyMessage. 3. Otherwise, render TaskList */}
      {tasks.length === 0 ? (
        <EmptyMessage />
      ) : (
        <TaskList tasks={tasks} />
      )}
    </div>
  );
}

export default App
