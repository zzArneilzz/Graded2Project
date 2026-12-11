// The shape of the cart and the smaller shape that is written to browser storage.
// Names and prices are never stored. They are always looked up from the catalogue.

export interface CartState {
  itemIds: string[]
  // How many times Add to cart was clicked for each
  // product. This stays in memory and is not written to browser storage.
  addClicks: Record<string, number>
  addItem: (productId: string) => void
  removeItem: (productId: string) => void
  clearCart: () => void
}

export interface SavedCart {
  // Product ids only. Names and prices are not saved,
  // so a later price change still comes from the catalogue.
  itemIds: string[]
}
