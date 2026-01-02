import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
  })
);

app.get("/health", (req, res) => res.json({ ok: true }));

// Catálogo simples (MVP) — depois você coloca BD
const PRODUCTS = [
  { id: "uni-01", title: "Uniforme FiveM (pacote)", price: 49.9 },
  { id: "art-01", title: "Arte personalizada", price: 35.0 },
  { id: "ovl-01", title: "Overlay Live (pack)", price: 59.9 },
  { id: "obs-01", title: "Organização de OBS Studio (serviço)", price: 80.0 }
];

app.get("/api/products", (req, res) => res.json(PRODUCTS));

/**
 * Cria uma "preferência" no Mercado Pago (Checkout Pro)
 * e devolve preferenceId + init_point pro frontend.
 *
 * Obs: os campos exatos da preferência você ajusta conforme a doc do Checkout Pro.
 */
app.post("/api/checkout/create-preference", async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return res.status(404).json({ error: "Produto não encontrado" });

    // Endpoint típico de Checkout Pro (Preferências).
    // Se a URL/estrutura mudar, ajuste conforme a doc oficial.
    const mpResponse = await fetch("https://api.mercadopago.com/checkout/preferences", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        items: [
          {
            title: product.title,
            quantity,
            unit_price: product.price,
            currency_id: "BRL"
          }
        ]
        // você pode adicionar back_urls, notification_url, external_reference etc.
      })
    });

    const data = await mpResponse.json();

    if (!mpResponse.ok) {
      return res.status(400).json({ error: "Erro Mercado Pago", details: data });
    }

    // Normalmente vem "id" (preferenceId) e "init_point" (link do checkout)
    return res.json({
      preferenceId: data.id,
      initPoint: data.init_point
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro interno" });
  }
});

// Webhook (opcional) — pra receber status do pagamento/notificações
app.post("/api/mp/webhook", (req, res) => {
  // aqui você vai validar assinatura e atualizar pedido no seu BD depois
  console.log("Webhook MP recebido:", req.body);
  res.sendStatus(200);
});

const port = process.env.PORT || 3001;
app.listen(port, "0.0.0.0", () => {
  console.log(`API rodando em http://localhost:${port}`);
});
