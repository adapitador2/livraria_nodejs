import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import routeCliente from "./src/routes/clientesRoute.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

const PORT = 4002;

app.use("/clientes", routeCliente);

app.listen(PORT, () => {
  return console.log(`servidor rodando em http://localhost:${PORT}`);
});
