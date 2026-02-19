import { useEffect, useState } from 'react'
import { format } from 'date-fns'
import './App.css'

function App() {
  // Store the current time and refresh it every second.
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <main className="clock-page">
      <section className="clock-card" aria-live="polite">
        <p className="clock-label">Current Date & Time</p>
        <p className="clock-time">{format(now, 'EEEE, MMMM d, yyyy h:mm:ss a')}</p>
      </section>
    </main>
  )
}

export default App
