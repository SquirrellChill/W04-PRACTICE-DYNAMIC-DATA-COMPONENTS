import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
const StatusBadge = ({ active, onToggle }) => (
 <button onClick={onToggle}>{active ? "Done":"Pending"}</button>
);
function App() {
 //  state as false pending
 const [isDone, setIsDone] = useState(false);
return (
    <div className="App">
      <h1>Task Status </h1>
      <StatusBadge active={isDone}onToggle={() => setIsDone(!isDone)}/>
    </div> 
  );
}

export default App;