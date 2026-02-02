import { useEffect, useRef } from 'react';

const Cart = ({ isOpen, toggleCart, cart, removeFromCart }) => {
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const cartRef = useRef();

    // Close when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (cartRef.current && !cartRef.current.contains(event.target) && isOpen) {
                // toggleCart(); // This might conflict with the trigger button, skipping for simplicity or careful implementation
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, toggleCart]);

    return (
        <div className={`cart-modal-overlay ${isOpen ? 'open' : ''}`}>
            <div className="cart-modal" ref={cartRef}>
                <div className="cart-header">
                    <h2>Your Cart ({cart.length})</h2>
                    <button className="close-cart" onClick={toggleCart}>&times;</button>
                </div>

                <div className="cart-items">
                    {cart.length === 0 ? (
                        <p>Your cart is empty.</p>
                    ) : (
                        cart.map((item, index) => (
                            <div key={`${item.id}-${index}`} className="cart-item">
                                <img src={item.image} alt={item.name} className="cart-item-img" />
                                <div className="cart-item-details">
                                    <h4>{item.name}</h4>
                                    <p>${item.price.toFixed(2)}</p>
                                    <button className="cart-item-remove" onClick={() => removeFromCart(index)}>
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="cart-footer">
                    <div className="cart-total">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%' }}>Checkout</button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
