import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>📰 React News</h2>
      <ul>
        <Link to="/"><li>Home</li></Link>
        <Link to="/business"><li>Business</li></Link>
        <Link to="/sports"><li>Sports</li></Link>
        <Link to="/technology"><li>Technology</li></Link>
      </ul>
    </nav>
  )
}

export default Navbar
