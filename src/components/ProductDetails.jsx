
const ProductDetails = ({ product, addToCart, onBack }) => {
    if (!product) return <div className="container">Loading...</div>;

    return (
        <div className="product-details-container container">
            <button className="back-btn" onClick={onBack}>
                &larr; Back to Shop
            </button>

            <div className="product-details-grid">
                <div className="details-image-section">
                    <img src={product.image} alt={product.name} className="details-main-image" />
                </div>

                <div className="details-info-section">
                    <div className="details-category">{product.category}</div>
                    <h1 className="details-title">{product.name}</h1>
                    <div className="details-price">${(product.price || 0).toFixed(2)}</div>

                    <p className="details-description">{product.description}</p>

                    <div className="details-add-to-cart">
                        <button className="btn btn-primary btn-large" onClick={() => addToCart(product)}>
                            Add to Cart
                        </button>
                    </div>

                    <div className="details-specs">
                        <div className="spec-item">
                            <h4>Material</h4>
                            <p>{product.material || 'N/A'}</p>
                        </div>

                        <div className="spec-item">
                            <h4>Fit</h4>
                            <p>{product.fit || 'Standard'}</p>
                        </div>

                        <div className="spec-item">
                            <h4>Care</h4>
                            <p>{product.care || 'See Instructions'}</p>
                        </div>
                    </div>

                    <div className="details-features">
                        <h4>Key Features</h4>
                        <ul>
                            {product.features && product.features.length > 0 ? (
                                product.features.map((feature, index) => (
                                    <li key={index}>{feature}</li>
                                ))
                            ) : (
                                <li>Premium Quality material</li>
                            )}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
