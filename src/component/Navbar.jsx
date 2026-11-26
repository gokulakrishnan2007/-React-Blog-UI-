
import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {

  const [show, setShow] = useState(false)

  return (
    <nav className="navbar">

      <button className="menu-btn" onClick={() => setShow(!show)}>
        ☰
      </button>

      <div className={`nav-links ${show ? "show" : ""}`}>

        <NavLink to="/" onClick={() => setShow(false)}>All</NavLink>

        <NavLink to="/fullstack" onClick={() => setShow(false)}>Full Stack</NavLink>

        <NavLink to="/datascience" onClick={() => setShow(false)}>Data Science</NavLink>

        <NavLink to="/cybersecurity" onClick={() => setShow(false)}>Cyber Security</NavLink>

        <NavLink to="/ai" onClick={() => setShow(false)}>AI</NavLink>

      </div>

    </nav>
  )
}

export default Navbar
