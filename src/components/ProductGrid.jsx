import ProductCard from './ProductCard';

const ProductGrid = ({ products, addToCart, title }) => {
    return (
        <section className="products-section container">
            <h2 className="section-title">{title}</h2>
            <div className="product-grid">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} addToCart={addToCart} />
                ))}
            </div>
        </section>
    );
};

export default ProductGrid;
