import type { ReactNode } from 'react'

export function Scramble({ children }: { children: ReactNode }) {
  return <span className="scramble"><span className="scramble-source">{children}</span></span>
}
