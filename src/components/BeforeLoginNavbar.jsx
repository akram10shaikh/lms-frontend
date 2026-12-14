import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './NavigationBar.css'
import logo from '../assets/logo.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSliders } from '@fortawesome/free-solid-svg-icons'

export default function NavigationBar(){
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleFilterClick = () => {
    const trimmed = searchQuery.trim()
    navigate(trimmed ? `/courses?q=${encodeURIComponent(trimmed)}` : '/courses')
  }

  return (
    <nav className="nav-root">
      <div className="nav-left">
        <Link to="/" className="logo-container">
          <span className="logo-icon"><img src={logo} alt="logo" /></span>
          <span className="logo-text">LearnPro</span>
        </Link>
      </div>

      <div className="nav-center">
        <div className="search-wrap">
          <input
            className="nav-search"
            placeholder="What do you like to learn ?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleFilterClick()
            }}
          />
          <button type="button" className="search-btn" aria-label="Filters" onClick={handleFilterClick}>
            <FontAwesomeIcon icon={faSliders} />
          </button>
        </div>
      </div>

      <div className="nav-right">
        <Link to="/login" className="btn-primary">Log in</Link>
        <Link to="/signup" className="btn-outline">Sign up</Link>
      </div>
    </nav>
  )
}
