// The saved cart comes from browser storage, so it is checked with
// plain functions before the app trusts it. A bad value does not crash.
// The cart starts empty instead.

import type { SavedCart } from '@/types'

// Checks that the value is a saved cart: an object whose itemIds is a list of
// non-empty text. Junk, a wrong shape, an empty id, or a number in the list
// returns false, and the cart starts empty.
export function isSavedCart(value: unknown): value is SavedCart {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  if (!('itemIds' in value) || !Array.isArray(value.itemIds)) {
    return false
  }

  for (const itemId of value.itemIds) {
    if (typeof itemId !== 'string' || itemId.trim() === '') {
      return false
    }
  }

  return true
}

// Converts version 0, an older cart of { id, qty } rows, into version 1,
// which keeps product ids only. Quantity is dropped. If the old value cannot
// be converted, this returns nothing and the cart starts empty.
export function migrateV0ToV1(old: unknown): SavedCart | undefined {
  if (typeof old !== 'object' || old === null) {
    return undefined
  }

  if (!('cart' in old) || !Array.isArray(old.cart)) {
    return undefined
  }

  const itemIds: string[] = []

  for (const entry of old.cart) {
    if (typeof entry !== 'object' || entry === null) {
      return undefined
    }

    if (!('id' in entry) || typeof entry.id !== 'string' || entry.id.trim() === '') {
      return undefined
    }

    const alreadySaved = itemIds.includes(entry.id)
    if (!alreadySaved) {
      itemIds.push(entry.id)
    }
  }

  return { itemIds }
}
