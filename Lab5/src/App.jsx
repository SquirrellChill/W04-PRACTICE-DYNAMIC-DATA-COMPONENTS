import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const TaskItem = ({ name, onRemove}) => (
  <li>{name}<button onClick={onRemove}>Delete</button></li>
);
function App() {
  const [task, setTask] = useState(["React","JSX","Props"]);

  const removeTask = (index) => {
    // logic to filter array
    // It keeps every item where the current index (i) is not equal to the indexToRemove.
    const updatedTasks = task.filter((_,i) => i !== index);
    setTask(updatedTasks);
  };

  return (
    <ul>
      {task.map((t, i) => <TaskItem key={i} name={t} onRemove={() =>removeTask(i)}/>)}
    </ul>
  )
}

export default App
