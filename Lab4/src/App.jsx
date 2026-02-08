import { useState } from 'react'
import './App.css'

function App() {
  const [list, setList] = useState(["Task 1"]);
  const handleAdd = () => {
    // Add new task to list without losing old data
    // create new task string
    const newTask = `Task ${list.length + 1}`;

    // Update list by copy old item then add the new one
    setList([...list, newTask]);
  };
  return (
    <div className="App">
      <button onClick={handleAdd}>Add Item</button>

      <ul>
        {/*  Render the list using .map() */}
        {list.map((item, index)=>(
          <li key={index}>{item}</li>
          ))}
      </ul>
    </div>
  )
}

export default App
