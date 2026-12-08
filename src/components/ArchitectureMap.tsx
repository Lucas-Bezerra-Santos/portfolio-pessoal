import { motion } from 'framer-motion'
import { useState } from 'react'
import styles from '../App.module.css'
import { content, type Language, type System } from '../content/portfolioCopy'

const nodes: { id: System; left: string; top: string }[] = [
  { id: 'home', left: '2%', top: '8%' },
  { id: 'login', left: '64%', top: '8%' },
  { id: 'users', left: '2%', top: '74%' },
  { id: 'backoffice', left: '64%', top: '74%' },
]

export function ArchitectureMap({
  language,
  reducedMotion,
}: {
  language: Language
  reducedMotion: boolean
}) {
  const [active, setActive] = useState<System>('home')
  const t = content[language]
  return (
    <div className={styles.mapWrap}>
      <svg
        className={styles.mapLines}
        viewBox="0 0 600 480"
        role="img"
        aria-label={
          language === 'pt'
            ? 'Quatro aplicações conectadas a uma plataforma modular'
            : 'Four applications connected to a modular platform'
        }
      >
        <motion.path
          d="M170 96 C225 96 225 192 300 218"
          initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.25 }}
        />
        <motion.path
          d="M430 96 C375 96 375 192 300 218"
          initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        />
        <motion.path
          d="M170 385 C225 385 225 280 300 244"
          initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.55 }}
        />
        <motion.path
          d="M430 385 C375 385 375 280 300 244"
          initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.7 }}
        />
      </svg>
      {nodes.map((node, index) => {
        const [name, description] = t.mapDetails[node.id]
        return (
          <motion.button
            key={node.id}
            className={`${styles.mapNode} ${active === node.id ? styles.mapNodeActive : ''}`}
            style={{ left: node.left, top: node.top }}
            onClick={() => setActive(node.id)}
            aria-pressed={active === node.id}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.82, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: reducedMotion ? 0 : 0.2 + index * 0.12,
              type: 'spring',
              stiffness: 140,
              damping: 16,
            }}
          >
            <span className={styles.nodeOrb} />
            <strong>{name}</strong>
            <small>{description}</small>
          </motion.button>
        )
      })}
      <motion.div
        className={styles.mapCore}
        initial={reducedMotion ? false : { opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          delay: reducedMotion ? 0 : 0.65,
          duration: 0.6,
          type: 'spring',
          stiffness: 110,
        }}
      >
        <span className={styles.coreOrbit} />
        <span className={styles.coreLabel}>{t.mapCenter}</span>
        <strong>{t.mapDetails[active][0]}</strong>
        <small>{t.mapHint}</small>
      </motion.div>
      <div className={styles.mapCoordinates}>EDU PLATFORM / MODULAR ARCHITECTURE</div>
    </div>
  )
}
