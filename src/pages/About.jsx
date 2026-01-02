export default function About() {
  return (
    <div>
      <section className="hero">
        <h1>Sobre a Loja ✨</h1>
        <p>
          Aqui você encontra produtos e serviços digitais: uniformes para FiveM, artes personalizadas,
          overlays de live e organização completa do OBS Studio.
        </p>
      </section>

      <section className="section">
        <h2>O que eu faço 🎨</h2>

        <div className="grid-3">
          <div className="card">
            <h3>Uniformes FiveM 🧵</h3>
            <p>
              Criação e ajustes de uniformes para facções/organizações, com padronização e visual
              profissional.
            </p>
          </div>

          <div className="card">
            <h3>Artes & Overlays 📸</h3>
            <p>
              Overlays, banners, thumbnails, packs e identidade visual para streamers e comunidades.
            </p>
          </div>

          <div className="card">
            <h3>OBS Studio 🖥️</h3>
            <p>
              Organização de cenas, fontes, alertas, transições e configuração para deixar sua live
              redonda.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Como funciona 🧾</h2>
        <div className="card">
          <ol style={{ margin: 0, paddingLeft: 18, color: "#cfcfcf", lineHeight: 1.6 }}>
            <li>Você escolhe um produto/serviço na vitrine.</li>
            <li>Finaliza o pagamento com Mercado Pago.</li>
            <li>
              Se for <strong>produto digital</strong>, você recebe a entrega conforme a forma definida
              pela loja (ex.: link/arquivo).
            </li>
            <li>
              Se for <strong>serviço personalizado</strong>, você envia referências/briefing e eu
              começo a produção.
            </li>
          </ol>
        </div>
      </section>

      <section className="section">
        <h2>Contato 📩</h2>
        <div className="card">
          <p style={{ marginTop: 0, color: "#cfcfcf" }}>
            Coloque aqui seus contatos:
          </p>

          <div style={{ display: "grid", gap: 8 }}>
            <div>📷 Instagram: <strong>@seu_instagram</strong></div>
            <div>💬 Discord: <strong>seu_user#0000</strong></div>
            <div>📨 Email: <strong>seuemail@gmail.com</strong></div>
          </div>

          <p style={{ marginBottom: 0, marginTop: 12, color: "#cfcfcf" }}>
            *Se quiser, eu posso criar uma página de “Contato” separada com formulário também.*
          </p>
        </div>
      </section>
    </div>
  );
}
