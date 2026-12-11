import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'

const storeName = 'Road to 28 - Mission 2 Guhit Bulilit'

export function Header() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1344px] items-center gap-3 px-4 min-[768px]:px-8 min-[1200px]:px-12">
        <Link
          to="/"
          className="text-[17px] font-bold text-foreground min-[768px]:text-[22px]"
        >
          {storeName}
        </Link>
        <div className="flex-1" />
        <Button
          nativeButton={false}
          render={<Link to="/cart" />}
          className="min-h-11 shrink-0 px-4"
        >
          Cart
        </Button>
      </div>
    </header>
  )
}
