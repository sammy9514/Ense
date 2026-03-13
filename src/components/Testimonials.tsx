import { TESTIMONIALS } from '../data';

export function Testimonials() {
  const stars = (n: number) => '★'.repeat(n) + '☆'.repeat(5 - n);

  return (
    <section className="testimonials">
      <p className="section-label reveal" style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
        Customer Love
      </p>
      <h2 className="reveal reveal-delay-1">What they say</h2>

      <div className="testimonials-track">
        {TESTIMONIALS.map(t => (
          <div key={t.id} className="testimonial-card reveal">
            <p className="testimonial-stars">{stars(t.rating)}</p>
            <p className="testimonial-text">{t.text}</p>
            <p className="testimonial-author">{t.author} — {t.location}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
