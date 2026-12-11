import type { ReactNode } from 'react'

interface PageContainerProps {
  children: ReactNode
}

export function PageContainer({ children }: PageContainerProps) {
  return (
    <div className="mx-auto w-full max-w-[1344px] px-4 min-[768px]:px-8 min-[1200px]:px-12">
      {children}
    </div>
  )
}
