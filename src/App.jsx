import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Makes from './components/Makes'
import Listings from './components/Listings'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Hero />
      <Listings />
      <Makes />
    </>
  )
}

export default App
