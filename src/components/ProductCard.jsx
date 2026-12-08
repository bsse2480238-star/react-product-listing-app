function ProductCard({ product }) {
  return (
    <div className="col">
      <article className="card directory-card h-100">
        <img
          src={product.thumbnail || product.images?.[0]}
          className="card-img-top product-image"
          style={{ objectFit: 'contain' }}
          alt={product.title}
          onError={(event) => {
            event.currentTarget.onerror = null
            event.currentTarget.src = 'https://placehold.co/300x200?text=Product'
          }}
        />
        <div className="card-body">
          <h2 className="card-title h5">{product.title}</h2>
          <p className="card-text text-secondary">{product.description}</p>
          <p className="card-text fw-bold text-primary mb-0">
            ${product.price.toFixed(2)}
          </p>
        </div>
      </article>
    </div>
  )
}

export default ProductCard
