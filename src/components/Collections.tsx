import { ArrowRight } from 'lucide-react';
import { COLLECTIONS } from '../data';

export function Collections() {
  return (
    <section className="collections" id="collections">
      <div className="collections-head">
        <p className="section-label reveal">Shop by Category</p>
        <h2 className="reveal reveal-delay-1">Train. Recover.<br />Repeat.</h2>
      </div>

      <div className="collections-grid">
        {COLLECTIONS.map((col, idx) => (
          <article
            key={col.id}
            className={`collection-card reveal reveal-delay-${idx + 1} ${col.featured ? 'featured' : ''}`}
          >
            <img src={col.image} alt={col.title} loading="lazy" />
            <div className="collection-overlay">
              <p className="collection-tag">{col.tag}</p>
              <h3 className="collection-title">{col.title}</h3>
              <a href="#shop" className="collection-link" id={`collection-link-${col.id}`}>
                Shop Now <ArrowRight size={14} strokeWidth={1.5} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
