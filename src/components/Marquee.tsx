const ITEMS = [
  "New Drop",
  "Built for Women",
  "Free UK Shipping",
  "Your Identity",
  "Sustainable Activewear",
  "Size XS–XL",
];

export function Marquee() {
  const repeated = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];
  return (
    <div className="marquee-strip" aria-hidden="true">
      <div className="marquee-track">
        {repeated.map((item, i) => (
          <span key={i}>
            {item}
            <span className="diamond"> ✦ </span>
          </span>
        ))}
      </div>
    </div>
  );
}
