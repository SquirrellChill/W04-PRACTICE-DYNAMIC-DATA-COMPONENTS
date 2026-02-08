import { useState } from 'react'
import './App.css'
function ProfileIcon({ name }){ 
  return(
    <div className="profile-box">
      <p>Logged in as: {name}</p>
    </div>
  );
}

function Header({ name }){
  return(
    <header>
      <ProfileIcon name={name}/>
    </header>
  );
}

function App(){
  const user = "John Doe";
  return(
    <div className="App">
      <Header name={user}/>
    </div>
  );
}

export default App;