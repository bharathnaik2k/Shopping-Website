
const ProductCard = ({ product, addToCart }) => {
    return (
        <div className="product-card">
            <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" />
                <div className="add-to-cart-overlay">
                    <button className="btn btn-primary" onClick={() => addToCart(product)}>
                        View Details
                    </button>
                </div>
            </div>
            <div className="product-info">
                <div className="product-category">{product.category}</div>
                <h3 className="product-name">{product.name}</h3>
                <div className="product-price">${product.price.toFixed(2)}</div>
            </div>
        </div>
    );
};

export default ProductCard;
