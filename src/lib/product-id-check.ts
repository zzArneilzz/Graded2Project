// A product id is lowercase letters and digits, with single hyphens between
// parts, such as oil-pastels. It is checked before the product page loads so a
// badly formed id shows the not-found page and never crashes.

const productIdPattern = /^[a-z0-9]+(-[a-z0-9]+)*$/

export function isValidProductId(id: string): boolean {
  return productIdPattern.test(id)
}
