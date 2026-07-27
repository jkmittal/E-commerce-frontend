import type { Product } from "../types/Product"

interface Props {
  product: Product
  addToCart: (product: Product) => void
}

const ProductCard = ({ product, addToCart }: Props) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      {product.description && <p className="product-description">{product.description}</p>}
      <p>₹{product.price}</p>
      <small>{product.stock ?? 0} in stock</small>
      <button onClick={() => addToCart(product)} disabled={(product.stock ?? 0) <= 0}>
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard
