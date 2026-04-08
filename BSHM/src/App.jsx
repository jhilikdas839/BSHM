import React from 'react'
import Index from './pages/Index'
import Navbar from './components/Nav'

const App = () => {
  return (
    <>
      <Navbar />

      {/*prevents hero from hiding behind navbar */}
      <div className="pt-16 md:pt-20">
        <Index />
      </div>
    </>
  )
}

export default App