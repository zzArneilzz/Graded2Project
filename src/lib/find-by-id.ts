// T means any item shape that has a text id. TypeScript then knows the
// found item is that same shape, for example a Product.

export function findById<T extends { id: string }>(
  items: T[],
  id: string,
): T | undefined {
  return items.find((item) => item.id === id)
}
