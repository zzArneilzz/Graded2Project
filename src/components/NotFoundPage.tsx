import { Link } from '@tanstack/react-router'

export function NotFoundPage() {
  return (
    <div>
      <h1 className="text-[28px] leading-[1.15] font-bold min-[768px]:text-[34px] min-[1200px]:text-[40px]">
        Page not found
      </h1>
      <p className="mt-4 text-text-secondary">This page is not part of the store.</p>
      <p className="mt-4">
        <Link to="/" className="text-accent underline">
          Home
        </Link>
      </p>
    </div>
  )
}
