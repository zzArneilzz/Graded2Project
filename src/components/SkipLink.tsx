// The skip link is the first focusable control on every page. It stays off
// screen until a keyboard user focuses it, then it appears at the top.
// Activating it moves focus to main. Main is not in the normal tab order.

import type { MouseEvent } from 'react'

function moveFocusToMain(event: MouseEvent<HTMLAnchorElement>) {
  const main = document.getElementById('main')
  if (main === null) {
    return
  }

  event.preventDefault()
  main.focus()
}

export function SkipLink() {
  return (
    <a
      href="#main"
      onClick={moveFocusToMain}
      className="absolute top-2 left-[-9999px] z-50 bg-primary px-4 py-3 text-primary-foreground focus:left-2"
    >
      Skip to main content
    </a>
  )
}
