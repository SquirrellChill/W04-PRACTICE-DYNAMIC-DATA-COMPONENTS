import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [search, setSearch] = useState("");
  const items = ["Apple", "Banana", "Cherry"];
  // Added .toLowerCase() to make the search case insensitive
  const filteredItems = items.filter(item => item.toLowerCase().includes(search));

  return (
    <div>
      <input type = "text"
      placeholder="Search items..."
      onChange={(e) => setSearch(e.target.value)}/>
      {/* Map filtered Items here */}

    <ul>
        {filteredItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
    </ul>
    {/* Visual feedback if nothing is found */}
      {filteredItems.length === 0 && <p>No results found!</p>}
    </div>
  )
}
export default App
