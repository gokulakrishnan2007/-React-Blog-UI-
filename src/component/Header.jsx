
import React from 'react'

const Header = () => {
  return (
    <div className="header">

      <h2 className="logo">Logo</h2>

      <h2 className="blog-title">Blog</h2>

      <div className="search-box">
        <input
          type="text" placeholder="What do you want to read?"
        />
        <button className="search-btn"></button>
      </div>

      <button className="signin">Sign In</button>

    </div>
  )
}

export default Header
