const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const pedidosRoutes = require("./routes/pedidos");
const persianasRoutes = require("./routes/persianas");
const authRoutes = require("./routes/auth");

const app = express();
const PORT = process.env.PORT || 4000;


if (process.env.NODE_ENV === 'production') {
  const allowedOrigins = [];
  if (process.env.FRONTEND_URL) allowedOrigins.push(process.env.FRONTEND_URL);
  const corsOptions = {
    origin: function(origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) !== -1) return callback(null, true);
      return callback(new Error('Not allowed by CORS'));
    }
  };
  app.use(cors(corsOptions));
} else {

  app.use(cors());
}
app.use(express.json());

if (!process.env.MONGO_URI) {
  console.error('❌ MONGO_URI não definido. Defina a variável de ambiente no .env');
} else {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("✅ Conectado ao MongoDB"))
    .catch((err) => console.error("❌ Erro ao conectar:", err));
}
app.get("/", (req, res) => res.send("API funcionando 🚀")); 

app.use("/api/persianas", persianasRoutes);
app.use("/api/pedidos", pedidosRoutes);
app.use("/api/auth", authRoutes);

app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
