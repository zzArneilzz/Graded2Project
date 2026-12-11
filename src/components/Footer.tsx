const storeName = 'Road to 28 - Mission 2 Guhit Bulilit'

export function Footer() {
  return (
    <footer className="mt-[72px] bg-surface text-center">
      <div className="mx-auto w-full max-w-[1344px] px-4 py-10 min-[768px]:px-8 min-[1200px]:px-12">
        <p className="text-[20px] font-bold text-foreground">{storeName}</p>
        <p className="text-text-secondary">Barangay UP Diliman kid-friendly store</p>
      </div>
    </footer>
  )
}
