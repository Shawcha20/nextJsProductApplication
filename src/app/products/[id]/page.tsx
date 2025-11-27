import ProductDetailsClient from './ProductDetailsClient'

// Generate static params for known product IDs (for static export)
export function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
    { id: '5' },
    { id: '6' },
  ]
}

// Allow dynamic params for products created after build
export const dynamicParams = true

interface PageProps {
  params: { id: string }
}

export default function ProductDetailsPage({ params }: PageProps) {
  return <ProductDetailsClient id={params.id} />
}
