import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div className="product-card" onClick={() => navigate(`/produto/${product.id}`)}>
      <div className="product-thumb">🛍️</div>
      <h3>{product.title}</h3>
      <p className="price">R$ {Number(product.price).toFixed(2)}</p>
      <button
        className="btn"
        onClick={(e) => {
          e.stopPropagation();
          navigate(`/produto/${product.id}`);
        }}
      >
        Ver produto
      </button>
    </div>
  );
}
