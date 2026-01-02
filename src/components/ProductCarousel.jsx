import { useMemo, useState } from "react";
import ProductCard from "./ProductCard.jsx";

export default function ProductCarousel({ products }) {
  const items = useMemo(() => products || [], [products]);
  const [index, setIndex] = useState(0);

  const visibleCount = 3; // quantos aparecem
  const maxIndex = Math.max(0, items.length - visibleCount);

  function prev() {
    setIndex((i) => Math.max(0, i - 1));
  }

  function next() {
    setIndex((i) => Math.min(maxIndex, i + 1));
  }

  if (!items.length) {
    return <p>Carregando vitrine...</p>;
  }

  return (
    <div className="carousel">
      <button className="carousel-btn" onClick={prev} disabled={index === 0}>
        ◀
      </button>

      <div className="carousel-viewport">
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${index * (100 / visibleCount)}%)` }}
        >
          {items.map((p) => (
            <div className="carousel-item" key={p.id}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>

      <button className="carousel-btn" onClick={next} disabled={index === maxIndex}>
        ▶
      </button>
    </div>
  );
}
