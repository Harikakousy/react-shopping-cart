function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />

      <div className="product-content">
        <p className="product-category">{product.category}</p>

        <h2>{product.name}</h2>

        <p className="product-description">
          {product.description}
        </p>

        <p className="product-rating">
          ⭐ {product.rating} ({product.reviews} reviews)
        </p>

        <p className="product-price">
          ${product.price.toFixed(2)}
        </p>

        <button
          type="button"
          className="add-button"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </article>
  )
}

export default ProductCard