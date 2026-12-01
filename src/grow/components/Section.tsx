import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

export default function Section({
  id,
  label,
  title,
  description,
  action,
  children,
}: {
  id: string
  label: string
  title: string
  description: string
  action?: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={id + '-heading'} className="section">
      <motion.div
        className="section-head"
        initial={{ y: 10 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
      >
        <div>
          <span className="eyebrow">{label}</span>
          <h2 id={id + '-heading'}>{title}</h2>
          <p>{description}</p>
        </div>
        {action}
      </motion.div>
      {children}
    </section>
  )
}
