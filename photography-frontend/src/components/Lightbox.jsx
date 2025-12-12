import React, { useEffect } from 'react'
import styles from '../styles/Lightbox.module.css'

export default function Lightbox({ images, index, onClose, onChange }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChange(Math.min(index + 1, images.length - 1))
      if (e.key === 'ArrowLeft') onChange(Math.max(index - 1, 0))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, images.length, onClose, onChange])

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true">
      <button onClick={onClose} className={styles.close}>✕</button>
      <img src={images[index].src} alt={images[index].title} />
      <p className={styles.caption}>{images[index].title}</p>
    </div>
  )
}
