import type { ReactNode } from 'react'

interface ContainerProps {
  children: ReactNode
  className?: string
}

// 1️⃣ One shared width and horizontal padding for every section
//    Why a component? Navbar, footer and each section must line up exactly;
//    repeating the classes everywhere would let them drift apart
const Container = ({ children, className = '' }: ContainerProps) => (
  <div className={`mx-auto w-full max-w-6xl px-6 ${className}`}>{children}</div>
)

export default Container