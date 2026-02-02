import { useState } from 'react';
import './App.css';
import Cart from './components/Cart';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import ProductDetails from './components/ProductDetails';
import ProductGrid from './components/ProductGrid';
import productsData from './data/products.json';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [category, setCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const toggleCart = () => setIsCartOpen(!isCartOpen);

  const addToCart = (product) => {
    setCart([...cart, product]);
    setIsCartOpen(true);
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const viewProduct = (product) => {
    setSelectedProduct(product);
    window.scrollTo(0, 0);
  };

  const goBack = () => {
    setSelectedProduct(null);
  };

  const handleSetCategory = (cat) => {
    setCategory(cat);
    setSelectedProduct(null);
  }

  const filteredProducts =
    category === "All"
      ? productsData
      : productsData.filter((p) => p.category === category);

  return (
    <div className="App">
      <Navbar
        cartCount={cart.length}
        toggleCart={toggleCart}
        setCategory={handleSetCategory}
      />
      <Cart
        isOpen={isCartOpen}
        toggleCart={toggleCart}
        cart={cart}
        removeFromCart={removeFromCart}
      />

      <main>
        {selectedProduct ? (
          <ProductDetails
            product={selectedProduct}
            addToCart={addToCart}
            onBack={goBack}
          />
        ) : (
          <>
            <Hero />
            <div className="features container">
              <div className="feature-item">
                <div className="feature-icon">✨</div>
                <h3>Premium Quality</h3>
                <p>Sourced from the finest materials around the globe.</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🌍</div>
                <h3>Sustainable</h3>
                <p>Committed to ethical manufacturing and shipping.</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🚚</div>
                <h3>Express Delivery</h3>
                <p>Free worldwide shipping on orders over $150.</p>
              </div>
            </div>

            <ProductGrid
              products={filteredProducts}
              addToCart={viewProduct}
              title={category === "All" ? "Latest Collection" : `${category}'s Collection`}
            />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
