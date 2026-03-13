import './index.css';
import { CartProvider } from './context/CartContext';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Collections } from './components/Collections';
import { Products } from './components/Products';
import { Story } from './components/Story';
import { Testimonials } from './components/Testimonials';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { CartSidebar } from './components/CartSidebar';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useEffect } from 'react';

function AppInner() {
  // Activate scroll reveal once on mount
  useScrollReveal();

  // Also re-run reveals on filter changes rendered after mount
  useEffect(() => {
    const trigger = () => {
      const els = document.querySelectorAll('.reveal:not(.visible)');
      const observer = new IntersectionObserver(
        entries => {
          entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      els.forEach(el => observer.observe(el));
      return () => observer.disconnect();
    };
    // Re-run on any DOM mutation (handles filtered products)
    const mo = new MutationObserver(trigger);
    mo.observe(document.body, { childList: true, subtree: true });
    trigger();
    return () => mo.disconnect();
  }, []);

  return (
    <>
      <CustomCursor />
      <Navbar />

      <main>
        <Hero />
        <Marquee />
        <Collections />
        <Products />
        <Story />
        <Testimonials />
        <Newsletter />
      </main>

      <Footer />
      <CartSidebar />
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppInner />
    </CartProvider>
  );
}
