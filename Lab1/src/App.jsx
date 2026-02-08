import React from 'react'
import './App.css'

const TaskItem = (props) =>{
  return(
    <div style = {{ border: '1px solid black', margin: '5px'}}>
      {/* Display name priority using curly brace for dynamic data */}
      <h3>Task: {props.info.name}</h3>
      <p>Priority: {props.info.priority}</p>
    </div>
  );
};

function App(){
  // data object to be passed as prop
  const taskData = { id: 101, name: "buy Milk", priority: "High"};

  //pass entire taskdata object to info prop
  return < TaskItem info={taskData}/>
}

export default App;
