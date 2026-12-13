import React from 'react'
import { Link } from 'react-router'

function Navbar() {
  return (
    <>
   <header className="sticky top-0 z-10 bg-accent border-b-4 border-text">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        
        <Link to="/" className="font-display text-xl sm:text-2xl uppercase">
          RecipeFinder
        </Link>
        
        <Link to="/" className="brutal press bg-card px-4 py-1 font-bold uppercase">
          Home
        </Link>
      </nav>
    </header>
    </>
  )
}

export default Navbar