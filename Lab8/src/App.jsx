import { useState } from 'react'
import './App.css'

// Child Component 
const ColorPicker = ({ onColorChange }) => (
  <div style={{ marginTop: '10px' }}>
    <label>Pick a background color: </label>
    <input 
      type="color" 
      onChange={(e) => onColorChange(e.target.value)} 
    />
  </div>
);

// Parent component
function App() {
  
  const [bg, setBg] = useState("#ffffff");

  return (

    <div style={{ backgroundColor: bg, height: '100vh'}}>
      <ColorPicker onColorChange={setBg} />
    </div>
  );
}

export default App;