import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Gallery from './components/Gallery'
import Lightbox from './components/Lightbox'
import styles from './styles/App.module.css'

export default function App() {
  const [index, setIndex] = useState(null)

  // Example: Replace with your local imports or URLs
  const images = [
    { id: 1, title: 'Beach', src: '/src/assets/55.jpg' },
    { id: 2, title: 'Mountains', src: '/src/assets/photo2.jpg' },
    { id: 3, title: 'City', src: '/src/assets/photo3.jpg' }
  ]

  return (
    <div className={styles.app}>
      <Navbar />
      <main className={styles.main}>
        <header className={styles.hero}>
          <h1>Your Name Photography</h1>
          <p>Portfolio & prints</p>
        </header>
        <Gallery images={images} onOpen={setIndex} />
        {index !== null && (
          <Lightbox images={images} index={index} onClose={() => setIndex(null)} onChange={setIndex}/>
        )}
      </main>
    </div>
  )
}
