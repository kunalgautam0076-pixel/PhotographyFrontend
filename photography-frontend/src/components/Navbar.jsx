// src/components/Navbar.jsx
import React from 'react'
import styles from '../styles/Navbar.module.css' // if missing, you can comment this out

export default function Navbar() {
  return (
    <nav className={styles?.nav || ''} style={{padding: 12}}>
      <div className={styles?.brand || ''}>YourName</div>
      <ul className={styles?.links || ''} style={{display: 'flex', gap: 12, listStyle: 'none', margin: 0}}>
        <li><a href="#portfolio">Portfolio</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  )
}
