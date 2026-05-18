
import { useState } from 'react'
import Stopwatch from "./components/Stopwatch"
import Timer from "./components/Timer"
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState("Timer")

  return (
    <div className="app">
      <div className="container">
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === "Timer" ? "active" : ""}`}
            onClick={() => setActiveTab("Timer")}
          >
            Timer
          </button>

          <button
            className={`tab-btn ${activeTab === "Stopwatch" ? "active" : ""}`}
            onClick={() => setActiveTab("Stopwatch")}
          >
            Stopwatch
          </button>
        </div>

        {activeTab === "Timer" ? <Timer /> : <Stopwatch />}
      </div>
    </div>
  )
}

export default App
