import { useEffect, useState } from 'react'
import { format } from 'date-fns'
import './App.css'

function App() {
  // Keep track of the current date/time.
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    // Update every second so the clock stays live.
    const clockTimer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(clockTimer)
  }, [])

  return (
    <div className="app">
      <h1> THEE CLOCK</h1>
      <p className="time-text">
        {format(currentTime, 'MM/dd/yyyy hh:mm:ss a')}
      </p>
    </div>
  )
}

export default App
