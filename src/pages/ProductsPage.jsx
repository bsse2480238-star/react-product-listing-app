import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { getProducts } from '../services/productService'

function ProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts()
        setProducts(data.products)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  return (
    <main className="container py-5">
      <div className="page-heading mb-4">
        <p className="text-primary text-uppercase fw-semibold mb-2">Product Listing App</p>
        <h1 className="fw-bold mb-2">Explore products</h1>
        <p className="text-secondary mb-0">Browse products loaded from the DummyJSON API.</p>
      </div>

      {loading && (
        <div className="text-center py-5" role="status">
          <div className="spinner-border text-primary" aria-hidden="true" />
          <p className="mt-3 mb-0">Loading products...</p>
        </div>
      )}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {!loading && !error && products.length === 0 && (
        <div className="alert alert-info" role="status">No products were found.</div>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  )
}

export default ProductsPage
