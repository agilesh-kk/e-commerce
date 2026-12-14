export default function ProductCard({ product, onAdd }) {
  const inStock = product.stockQuantity > 0

  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      {product.description && <p className="product-desc">{product.description}</p>}
      <p className="product-price">${Number(product.price).toFixed(2)}</p>
      <p className="product-stock">{inStock ? `In stock: ${product.stockQuantity}` : 'Out of stock'}</p>
      {onAdd && (
        <button type="button" className="primary" disabled={!inStock} onClick={() => onAdd(product)}>
          Add to cart
        </button>
      )}
    </div>
  )
}
