import React from 'react'
import styles from '../styles/PhotoCard.module.css'

export default function PhotoCard({ image, onClick }) {
  return (
    <button className={styles.card} onClick={onClick} aria-label={image.title}>
      <img className={styles.img} src={image.src} alt={image.title} loading="lazy"/>
      <div className={styles.meta}>{image.title}</div>
    </button>
  )
}
