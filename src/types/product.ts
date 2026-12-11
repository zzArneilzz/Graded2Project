export type Category =
  | 'Art Materials'
  | 'Coloring Materials'
  | 'Paint Tools & Accessories'

export interface ProductSpec {
  label: string
  value: string
}

export interface Product {
  id: string
  name: string
  category: Category
  // A peso number. The price includes 12% VAT.
  price: number
  image: string
  // True when the Sale badge should show.
  onSale: boolean
  description?: string
  specs?: ProductSpec[]
}
