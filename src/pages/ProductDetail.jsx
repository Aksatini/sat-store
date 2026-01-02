import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loadingBuy, setLoadingBuy] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:3001/api/products/${id}`)
      .then((r) => r.json())
      .then(setProduct)
      .catch(console.error);
  }, [id]);

  async function buy() {
    setLoadingBuy(true);
    try {
      const r = await fetch("http://localhost:3001/api/checkout/create-preference", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: id, quantity: 1 }),
      });
      const data = await r.json();

      if (!r.ok) {
        alert("Erro ao criar pagamento. Veja console.");
        console.log(data);
        return;
      }

      window.location.href = data.initPoint;
    } finally {
      setLoadingBuy(false);
    }
  }

  if (!product) return <p>Carregando produto...</p>;

  return (
    <div className="sale">
      <button className="link" onClick={() => navigate(-1)}>⬅ Voltar</button>

      <div className="sale-box">
        <div className="sale-thumb">🧾</div>

        <div className="sale-info">
          <h1>{product.title}</h1>
          <p className="sale-desc">
            Aqui você coloca uma descrição bonita do produto/serviço (depois a gente puxa do backend).
          </p>

          <div className="sale-price">
            <span>Valor:</span>
            <strong>R$ {Number(product.price).toFixed(2)}</strong>
          </div>

          <button className="btn primary" onClick={buy} disabled={loadingBuy}>
            {loadingBuy ? "Gerando pagamento..." : "Comprar com Mercado Pago 💳"}
          </button>
        </div>
      </div>
    </div>
  );
}
