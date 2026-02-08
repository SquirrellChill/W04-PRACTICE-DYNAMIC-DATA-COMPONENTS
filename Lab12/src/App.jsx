import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Header() {
  return (
    <header style={{ 
      backgroundColor: '#1a1a2e', 
      padding: '40px', 
      borderRadius: '8px',
      marginBottom: '20px',
      textAlign: 'center',
      border: '1px solid #333'
    }}>
      <h1 style={{ color: '#ffcc00', fontSize: '2rem', margin: 0 }}>
        WELCOME TO THIS COURSE!
      </h1>
    </header>
  );
}
function App() {
  return (
    <div style={{ 
      backgroundColor: '#0f0f1b', 
      color: '#ffffff', 
      minHeight: '100vh', 
      padding: '50px',
      fontFamily: 'sans-serif'
    }}>
      {/* New Header Component */}
      <Header />

      {/* Main Content Section */}
      <main style={{ 
        backgroundColor: '#1a1a2e', 
        padding: '40px', 
        borderRadius: '8px', 
        textAlign: 'center',
        lineHeight: '1.6',
        border: '1px solid #333'
      }}>
        <p style={{ maxWidth: '800px', margin: '0 auto 20px auto', fontSize: '0.8rem' }}>
          React (also known as React.js or ReactJS) is a free and open-source front-end 
          JavaScript library for building user interfaces based on components. It is 
          maintained by Meta (formerly Facebook) and a community of individual developers 
          and companies.React can be used to develop single-page, mobile, or server-rendered applications 
          with frameworks like Next.js. Because React is only concerned with 
          the user interface and rendering components to the DOM, React applications often 
          rely on libraries for routing and other client-side functionality.
        </p>
        <p style={{ color: '#4da6ff' }}>
          You can find the React doc at <a href="https://react.dev/" style={{ color: '#4da6ff' }}>https://react.dev/</a> 
        </p>
      </main>
    </div>
  );
}

export default App;
