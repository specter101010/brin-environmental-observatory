import { useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import { growAsset } from '../assets'

type Photo = { title: string; alt: string; file: string }

export default function GalleryPhoto({
  photo,
  icon: Icon,
}: {
  photo: Photo
  icon: LucideIcon
}) {
  const [failed, setFailed] = useState(false)
  return (
    <figure className="panel photo-card">
      {photo.file && !failed ? (
        <img
          src={growAsset('photos/' + photo.file)}
          alt={photo.alt}
          loading="lazy"
          width={1200}
          height={900}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="photo-placeholder">
          <Icon size={32} aria-hidden="true" />
          <span>{failed ? 'Photo could not load' : 'Photo coming soon'}</span>
        </div>
      )}
      <figcaption>{photo.title}</figcaption>
    </figure>
  )
}
