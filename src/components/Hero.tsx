import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete) {
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', () => img.classList.add('loaded'));
    }
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <img ref={imgRef} src="/hero.png" alt="ENSE — Effortless Luxury" fetchPriority="high" />
      </div>
      <div className="hero-overlay" />

      <div className="hero-content page-fade">
        <p className="hero-label">Spring Drop 2026 — Built for Women</p>
        <h1>Move.<br />Own It.</h1>
        <a href="#shop" className="hero-cta" id="hero-shop-cta">
          Shop the Drop <ArrowRight size={16} strokeWidth={1.5} />
        </a>
      </div>

      <div className="hero-scroll-hint">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
