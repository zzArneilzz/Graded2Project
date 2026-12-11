// This store is the only place the cart lives.
// It keeps product ids, and how many times Add to cart was clicked.
// Browser storage saves the ids only, so names and prices stay in the catalogue.

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { getProductById } from '@/lib/catalogue'
import { isSavedCart, migrateV0ToV1 } from '@/lib/saved-cart-checks'
import type { CartState, SavedCart } from '@/types'

const savedCartVersion = 1
const emptyItemIds: string[] = []

export const cartStorageKey = 'road-to-28-cart'

function emptySavedCart(): SavedCart {
  return { itemIds: emptyItemIds }
}

// Version 0 was an older cart of { id, qty } rows. It becomes version 1 ids.
// Any other saved value is kept only when it is a real saved cart.
// A value that fails the check becomes an empty cart.
function migrateSavedCart(persistedState: unknown, version: number): SavedCart {
  if (version === 0) {
    const migrated = migrateV0ToV1(persistedState)
    if (migrated === undefined) {
      return emptySavedCart()
    }
    return migrated
  }

  if (isSavedCart(persistedState)) {
    return persistedState
  }

  return emptySavedCart()
}

// Reads the saved cart through isSavedCart. A bad value does not replace the
// ids already in memory. Click counts are never read back from storage.
function mergeSavedCart(persistedState: unknown, currentState: CartState): CartState {
  if (!isSavedCart(persistedState)) {
    return {
      ...currentState,
      itemIds: emptyItemIds,
    }
  }

  return {
    ...currentState,
    itemIds: persistedState.itemIds,
  }
}

// One CartState describes the data and the actions.
// Persist key road-to-28-cart, version 1. partialize saves { itemIds } only.
export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      itemIds: emptyItemIds,
      addClicks: {},

      // Adds the id once when the product is in the catalogue. Every click,
      // including a repeat, raises that product's addClicks by 1.
      // An id that is not in the catalogue is ignored.
      addItem: (productId) => {
        const product = getProductById(productId)
        if (product === undefined) {
          return
        }

        set((state) => {
          const alreadyInCart = state.itemIds.includes(productId)
          const nextItemIds = alreadyInCart
            ? state.itemIds
            : [...state.itemIds, productId]
          const clicksSoFar = state.addClicks[productId] ?? 0

          return {
            itemIds: nextItemIds,
            addClicks: {
              ...state.addClicks,
              [productId]: clicksSoFar + 1,
            },
          }
        })
      },

      // Removes that product id only. Other ids stay, in the same order.
      removeItem: (productId) => {
        set((state) => ({
          itemIds: state.itemIds.filter((itemId) => itemId !== productId),
        }))
      },

      // Empties the cart. Click counts are cleared too, because they belong
      // to this visit and are not part of the saved cart.
      clearCart: () => {
        set({
          itemIds: emptyItemIds,
          addClicks: {},
        })
      },
    }),
    {
      name: cartStorageKey,
      version: savedCartVersion,
      partialize: (state) => ({ itemIds: state.itemIds }),
      migrate: migrateSavedCart,
      merge: mergeSavedCart,
    },
  ),
)

// The ids in the cart, in the order they were added.
export function selectCartItemIds(state: CartState): string[] {
  return state.itemIds
}

// How many products are in the cart. Each product is counted once.
export function selectItemCount(state: CartState): number {
  return state.itemIds.length
}

// True when that product id is already in the cart.
export function selectIsInCart(productId: string): (state: CartState) => boolean {
  return (state) => state.itemIds.includes(productId)
}

// How many times Add to cart was clicked for that product during this visit.
export function selectAddClicks(productId: string): (state: CartState) => number {
  return (state) => state.addClicks[productId] ?? 0
}
