import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Hello World!</h1>
        <p className="subtitle">Welcome to your React counter app</p>
        
        <div className="counter-section">
          <div className="count-display">{count}</div>
          <button 
            className="counter-button"
            onClick={() => setCount(count + 1)}
          >
            Increment Counter
          </button>
          <button 
            className="reset-button"
            onClick={() => setCount(0)}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
