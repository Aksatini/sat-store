import { useEffect, useState } from "react";
import ProductCarousel from "../components/ProductCarousel.jsx";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/api/products")
      .then((r) => r.json())
      .then(setProducts)
      .catch(console.error);
  }, []);

  return (
    <div>
      <section className="hero">
        <h1>Vitrine de Produtos 🛒</h1>
        <p>Uniformes FiveM • Artes personalizadas • Overlays • OBS Studio</p>
      </section>

      <section className="section">
        <h2>Em destaque 🔥</h2>
        <ProductCarousel products={products} />
      </section>

      <section className="section">
        <h2>O que eu vendo 🎨</h2>

        <div className="grid-3">
          <div className="card">
            <h3>Uniformes FiveM 🧵</h3>
            <p>Pacotes e peças personalizadas pra sua fac/organização.</p>
          </div>

          <div className="card">
            <h3>Artes & Overlays 🎭</h3>
            <p>Overlays de live, banners, thumbnails, packs e identidade visual.</p>
          </div>

          <div className="card">
            <h3>Organização OBS 🖥️</h3>
            <p>Cenas, fontes, alertas, transições e padronização completa.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
