import type { Product } from "../types/Product"

interface Props {
  product: Product
  addToCart: (product: Product) => void
}

const ProductCard = ({ product, addToCart }: Props) => {
  return (
    <div className="product-card">
      <div className="image-wrap">
        <img src={product.image} alt={product.name} />
        <span className={product.available ? "status-badge available" : "status-badge unavailable"}>
          {product.available ? "Available" : "Unavailable"}
        </span>
      </div>

      <div className="product-content">
        <p className="category-chip">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="product-desc">{product.description}</p>

        <div className="product-bottom">
          <strong>₹{product.price}</strong>
          <button
            disabled={!product.available}
            onClick={() => addToCart(product)}
          >
            {product.available ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard