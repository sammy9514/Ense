import { X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

export function CartSidebar() {
  const { items, isOpen, dispatch, total, itemCount } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch({ type: 'CLOSE' })}
          />
          <div className={`cart-sidebar ${isOpen ? 'open' : ''}`} id="cart-sidebar">
            <div className="cart-header">
              <h3>Your Bag {itemCount > 0 && `(${itemCount})`}</h3>
              <button
                className="cart-close"
                onClick={() => dispatch({ type: 'CLOSE' })}
                aria-label="Close cart"
                id="cart-close-btn"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="cart-empty">
                <p>Your bag is empty</p>
                <span style={{ fontSize: '0.75rem', color: 'var(--mid)', letterSpacing: '0.1em' }}>
                  Explore the collection
                </span>
              </div>
            ) : (
              <div className="cart-items">
                {items.map(item => (
                  <div key={`${item.product.id}-${item.size}`} className="cart-item">
                    <div className="cart-item-img">
                      <img src={item.product.image} alt={item.product.name} />
                    </div>
                    <div>
                      <p className="cart-item-name">{item.product.name}</p>
                      <p className="cart-item-meta">Size {item.size} · Qty {item.quantity}</p>
                      <p className="cart-item-price">{item.product.price}</p>
                      <button
                        className="cart-remove"
                        id={`cart-remove-${item.product.id}`}
                        onClick={() => dispatch({ type: 'REMOVE', productId: item.product.id, size: item.size })}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {items.length > 0 && (
              <div className="cart-footer">
                <div className="cart-total">
                  <span>Order Total</span>
                  <strong>${total.toLocaleString()}</strong>
                </div>
                <button className="cart-checkout" id="cart-checkout-btn">
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
