import { ArrowRight } from 'lucide-react';

export function Story() {
  return (
    <section className="story" id="story">
      <div className="story-inner">
        <div className="story-image reveal">
          <img src="/editorial.png" alt="The ENSE story" />
          <div className="story-image-badge">
            Est.<br />2022 ·<br />London
          </div>
        </div>

        <div className="story-text">
          <p className="section-label reveal">Our Manifesto</p>
          <h2 className="reveal reveal-delay-1">
            Engineered to<br /><span className="gradient-text">Empower</span>
          </h2>
          <p className="reveal reveal-delay-2">
            ENSE was born for the women who train hard and take their energy to the streets. 
            No compromises on performance, zero sacrifices on style. We build gear that 
            sculpts, supports, and moves with your body.
          </p>
          <p className="reveal reveal-delay-3">
            Designed in London exclusively for the female form. Whether you're hitting 
            a new PR on the platform or running the city afterwards, our activewear is 
            built to make you feel unstoppable.
          </p>
          <a href="#newsletter" className="story-cta reveal reveal-delay-4" id="story-read-more">
            Join the movement <ArrowRight size={14} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}
