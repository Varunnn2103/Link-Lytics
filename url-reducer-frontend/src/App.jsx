import './App.css'
import { BrowserRouter as Router } from 'react-router-dom'
import { getApps } from './helper'

function App() {

  const CurrentApp = getApps()

  return (
    <Router>
        <CurrentApp />
    </Router> 
  )
}

export default App
