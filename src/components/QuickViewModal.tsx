import { useState } from 'react';
import { X } from 'lucide-react';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  product: Product;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: Props) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] ?? product.sizes[0]);
  const { dispatch } = useCart();

  const handleAdd = () => {
    dispatch({ type: 'ADD', product, size: selectedSize });
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={e => { if (e.target === e.currentTarget) onClose(); }}
        id="quick-view-modal"
      >
        <motion.div
          className="modal-panel"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ type: 'spring', damping: 22, stiffness: 220 }}
        >
          <div className="modal-image">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="modal-body" style={{ position: 'relative' }}>
            <button
              className="modal-close"
              onClick={onClose}
              aria-label="Close"
              id="modal-close-btn"
              style={{ top: '1rem', right: '1rem' }}
            >
              <X size={18} strokeWidth={1.5} />
            </button>

            <p className="section-label" style={{ marginBottom: '0.5rem' }}>ENSE</p>
            <h2 className="modal-product-name">{product.name}</h2>
            <p style={{ color: 'var(--mid)', fontSize: '0.8rem', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              {product.subtitle}
            </p>
            <p className="modal-price">{product.price}</p>

            <p className="modal-section-label">Select Size</p>
            <div className="size-selector">
              {product.sizes.map(s => (
                <button
                  key={s}
                  className={`size-opt ${selectedSize === s ? 'selected' : ''}`}
                  id={`size-opt-${s}`}
                  onClick={() => setSelectedSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>

            <button
              className="modal-add-btn"
              id="modal-add-to-cart"
              onClick={handleAdd}
            >
              Add to Bag — {product.price}
            </button>

            <p style={{ fontSize: '0.7rem', color: 'var(--mid)', marginTop: '1rem', lineHeight: 1.6 }}>
              Free returns within 30 days. Sustainable packaging. Ships worldwide.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
