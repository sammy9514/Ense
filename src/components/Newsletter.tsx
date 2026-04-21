import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="newsletter" id="newsletter">
      <p className="section-label reveal">Stay in the loop</p>
      <h2 className="reveal reveal-delay-1">The 4ENSE Journal</h2>
      <p className="reveal reveal-delay-2">
        New arrivals, limited drops, and behind-the-scenes stories.
        <br />
        Subscribe and get 10% off your first order.
      </p>

      {submitted ? (
        <p
          style={{
            fontFamily: "var(--font-serif)",
            fontStyle: "italic",
            fontSize: "1.25rem",
            color: "var(--charcoal)",
          }}
          className="reveal"
        >
          Thank you — welcome to ENSE ✦
        </p>
      ) : (
        <form
          className="newsletter-form reveal reveal-delay-3"
          onSubmit={handleSubmit}
          id="newsletter-form"
          noValidate
        >
          <input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            id="newsletter-email"
            aria-label="Email address"
          />
          <button
            type="submit"
            className="newsletter-submit"
            id="newsletter-submit"
          >
            Subscribe →
          </button>
        </form>
      )}

      {error && (
        <p
          style={{
            color: "var(--rose)",
            fontSize: "0.75rem",
            marginTop: "0.5rem",
          }}
        >
          {error}
        </p>
      )}
      {!submitted && (
        <p className="newsletter-note">
          No spam, unsubscribe anytime. We respect your privacy.
        </p>
      )}
    </section>
  );
}
