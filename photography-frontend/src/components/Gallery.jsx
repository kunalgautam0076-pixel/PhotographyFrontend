import React from 'react'
import PhotoCard from './PhotoCard'
import styles from '../styles/Gallery.module.css'

export default function Gallery({ images, onOpen }) {
  return (
    <div className={styles.grid}>
      {images.map((img, i) => (
        <PhotoCard key={img.id} image={img} onClick={() => onOpen(i)} />
      ))}
    </div>
  )
}
