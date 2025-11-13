import express from "express";
import cors from "cors";
import 'dotenv/config';
import { PrismaClient } from "./generated/client";
import continenteRoutes from "./routes/continenteRoutes";
import paisRoutes from "./routes/paisRoutes";
import cidadeRoutes from "./routes/cidadeRoutes";

const app = express();
const prisma = new PrismaClient();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: "http://localhost:5173" }));

// Rotas
app.use("/api/continentes", continenteRoutes);
app.use("/api/paises", paisRoutes);
app.use("/api/cidades", cidadeRoutes);

app.get("/", (req, res) => res.send("ok"));

// Iniciar o servidor
app.listen(process.env.PORT || 4000, () => {
  console.log("Server rodando na porta " + (process.env.PORT || 4000));
});

// Função para testar conexão com banco
async function testDb() {
  try {
    const count = await prisma.continente.count();
    console.log(`Conexão com banco OK!`);
  } catch (error) {
    console.error("Erro ao conectar no banco:", error);
  }
}

testDb();
