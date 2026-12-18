import { Fragment } from 'react'

/** Turns "Designing *calm, useful* products" into text with the starred part as the italic accent. */
export function withAccent(text: string) {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith('*') && part.endsWith('*') ? (
      <span key={i} className="serif-accent pr-[0.04em]">
        {part.slice(1, -1)}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}

/** Plain text version (no stars), for metadata and aria labels. */
export const plain = (text: string) => text.replace(/\*/g, '')
