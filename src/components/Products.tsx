import { useState } from 'react';
import { Heart } from 'lucide-react';
import { PRODUCTS } from '../data';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';
import { QuickViewModal } from './QuickViewModal';

const FILTERS = [
  { key: 'all',       label: 'All' },
  { key: 'tops',      label: 'Tops & Bras' },
  { key: 'bottoms',   label: 'Leggings & Shorts' },
  { key: 'sets',      label: 'Sets' },
  { key: 'outerwear', label: 'Hoodies & Jackets' },
] as const;

type FilterKey = (typeof FILTERS)[number]['key'];

export function Products() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [wishlist, setWishlist] = useState<Set<number>>(new Set());
  const [quickView, setQuickView] = useState<Product | null>(null);
  const { dispatch } = useCart();

  const filtered = activeFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeFilter);

  const toggleWishlist = (id: number) => {
    setWishlist(prev => {
      const s = new Set(prev);
      s.has(id) ? s.delete(id) : s.add(id);
      return s;
    });
  };

  const handleAddToCart = (product: Product) => {
    dispatch({ type: 'ADD', product, size: product.sizes[1] ?? product.sizes[0] });
  };

  return (
    <>
      <section className="products" id="shop">
        <div className="products-head">
          <div>
            <p className="section-label reveal">New Collection</p>
            <h2 className="reveal reveal-delay-1">Shop the Edit</h2>
          </div>
          <div className="filter-bar reveal reveal-delay-2">
            {FILTERS.map(f => (
              <button
                key={f.key}
                className={`filter-btn ${activeFilter === f.key ? 'active' : ''}`}
                id={`filter-${f.key}`}
                onClick={() => setActiveFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="products-grid">
          {filtered.map((product, idx) => (
            <article
              key={product.id}
              className={`product-card reveal reveal-delay-${(idx % 4) + 1}`}
              data-product-id={product.id}
            >
              <div className="product-image-wrap">
                <img src={product.image} alt={product.name} loading="lazy" />

                <button
                  className={`wishlist-btn ${wishlist.has(product.id) ? 'active' : ''}`}
                  aria-label={wishlist.has(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                  id={`wishlist-${product.id}`}
                  onClick={() => toggleWishlist(product.id)}
                >
                  <Heart size={16} strokeWidth={1.5} fill={wishlist.has(product.id) ? 'currentColor' : 'none'} />
                </button>

                <div className="product-actions">
                  <button
                    className="btn-quick-view"
                    id={`quick-view-${product.id}`}
                    onClick={() => setQuickView(product)}
                  >
                    Quick View
                  </button>
                  <button
                    className="btn-add-cart"
                    id={`add-cart-${product.id}`}
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Bag
                  </button>
                </div>
              </div>

              <div className="product-info">
                {product.isNew && (
                  <p className="product-sub">New In</p>
                )}
                <h3 className="product-name">{product.name}</h3>
                <p className="product-sub">{product.subtitle}</p>
                <p className="product-price">{product.price}</p>
                <div className="product-sizes">
                  {product.sizes.map(s => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {quickView && (
        <QuickViewModal
          product={quickView}
          onClose={() => setQuickView(null)}
        />
      )}
    </>
  );
}
