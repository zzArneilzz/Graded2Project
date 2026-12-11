import type { ProductSpec } from '@/types'

interface ProductSpecsProps {
  specs: ProductSpec[]
}

export function ProductSpecs({ specs }: ProductSpecsProps) {
  if (specs.length === 0) {
    return null
  }

  return (
    <dl className="grid gap-3">
      {specs.map((spec) => (
        <div key={spec.label} className="grid grid-cols-[8rem_1fr] gap-x-4">
          <dt className="text-sm text-muted-foreground">{spec.label}</dt>
          <dd className="text-sm text-foreground">{spec.value}</dd>
        </div>
      ))}
    </dl>
  )
}
