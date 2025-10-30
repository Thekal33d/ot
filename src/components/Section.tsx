import React from 'react'

export default function Section({ id, children, className = '' }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-6 md:px-8 ${className}`}>{children}</section>
  )
}


