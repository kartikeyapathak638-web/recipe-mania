import React from 'react'
import { Link } from 'react-router'

function NotFound() {
  return (
    <main className="max-w-xl mx-auto px-4 py-16">
      <div className="brutal bg-blue p-8 text-center">
        <h1 className="font-display text-8xl mb-2">404</h1>
        <h2 className="font-display text-2xl uppercase mb-3">Page not found</h2>
        <p className="font-medium mb-6">The page you are looking for does not exist.</p>
        <Link to="/" className="brutal press bg-yellow px-5 py-2 inline-block font-bold uppercase">
          Back to home
        </Link>
      </div>
    </main>
  )
}

export default NotFound