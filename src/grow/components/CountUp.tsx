import { useEffect, useState } from 'react'
import { animate, useReducedMotion } from 'framer-motion'

export default function CountUp({
  value,
  digits = 0,
}: {
  value: number
  digits?: number
}) {
  const reduced = useReducedMotion()
  const [shown, setShown] = useState(reduced ? value : 0)
  useEffect(() => {
    if (reduced) return
    const animation = animate(0, value, { duration: 1.15, onUpdate: setShown })
    return () => animation.stop()
  }, [value, reduced])
  return (
    <span>
      <span className="sr-only">
        {value.toLocaleString('en-US', { minimumFractionDigits: digits })}
      </span>
      <span aria-hidden="true">
        {(reduced ? value : shown).toLocaleString('en-US', {
          minimumFractionDigits: digits,
          maximumFractionDigits: digits,
        })}
      </span>
    </span>
  )
}
