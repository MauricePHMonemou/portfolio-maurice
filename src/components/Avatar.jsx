import { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import profileImg from '../assets/images/profile.jpeg'

const PHOTO_DURATION = 12000
const INITIALS_DURATION = 4000

// Alterne la photo et les initiales. Les initiales restent affichées si la photo
// ne charge pas ; la photo reste fixe si l'utilisateur a réduit les animations.
export default function Avatar({ className = '', initialsSize = 20, objectPosition = 'center' }) {
  const [showPhoto, setShowPhoto] = useState(true)
  const [photoFailed, setPhotoFailed] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (photoFailed || reduceMotion) return
    const timer = setTimeout(
      () => setShowPhoto((visible) => !visible),
      showPhoto ? PHOTO_DURATION : INITIALS_DURATION
    )
    return () => clearTimeout(timer)
  }, [showPhoto, photoFailed, reduceMotion])

  const photoVisible = !photoFailed && (showPhoto || reduceMotion)

  return (
    <span
      role="img"
      aria-label="Maurice MONEMOU"
      className={`relative block flex-shrink-0 rounded-full overflow-hidden ${className}`}
      style={{
        background: '#0f172a',
        border: '2px solid rgba(96,165,250,0.3)',
        boxShadow: '0 0 10px rgba(96,165,250,0.15)',
      }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center font-bold"
        style={{ color: '#60a5fa', fontSize: initialsSize, letterSpacing: '0.02em' }}
      >
        MM
      </span>
      {!photoFailed && (
        <motion.img
          src={profileImg}
          alt=""
          onError={() => setPhotoFailed(true)}
          initial={false}
          animate={{ opacity: photoVisible ? 1 : 0, scale: photoVisible ? 1 : 1.08 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition }}
        />
      )}
    </span>
  )
}
