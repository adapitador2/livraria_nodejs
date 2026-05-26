import express from "express";
import clientesController from "../controllers/clientesController.js";

const routeCliente = express.Router();

routeCliente.get("/", clientesController.getAllClientes);

routeCliente.get("/:email", clientesController.clienteByEmail);

routeCliente.post("/", clientesController.storeCliente);

routeCliente.put("/:id", clientesController.updateClienteById);

routeCliente.delete("/:id", clientesController.removeCliente);

export default routeCliente;
