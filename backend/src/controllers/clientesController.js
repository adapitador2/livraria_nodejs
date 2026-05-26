import clientesModel from "../models/clientesModel.js";

class ClientesController {
  async getAllClientes(req, res) {
    const allClientes = await clientesModel.showClientes();

    if (allClientes.length === 0) {
      return res.json({ messange: "nenhum usuario encontrado" });
    }

    return res.json(allClientes);
  }

  async clienteByEmail(req, res) {
    const { email } = req.body;

    const [findEmail] = await clientesModel.getClienteByEmail(email);

    if (findEmail?.email === email) {
      return res.json({ message: "email já cadastrado" });
    }

    return res.json({ email: findEmail.email });
  }

  async storeCliente(req, res) {
    const { nome, email, telefone, cidade, estado } = req.body;

    if (!nome || !email || !telefone || !cidade || !estado) {
      return res.json({ message: "todos os campos são obrigatórios" });
    }

    const [findEmail] = await clientesModel.getClienteByEmail(email);

    if (findEmail?.email === email) {
      return res.json({ message: "email já cadastrado" });
    }

    const createCliente = await clientesModel.createCliente(req.body);

    if (createCliente.affectedRows === 0) {
      return res.json({ message: "não foi possivel realizar o cadastro" });
    }

    return res.json({ message: "cadastro realizado" });
  }

  async updateClienteById(req, res) {
    const id = Number(req.params.id);

    const { nome, email, telefone, cidade, estado } = req.body;

    if (nome === "" || !email || !telefone || !cidade || !estado) {
      return res.json({ message: "todos os campos são obrigatórios" });
    }

    const [findEmail] = await clientesModel.getClienteByEmail(email);

    if (findEmail?.email === email) {
      return res.json({ message: "email já cadastrado" });
    }

    const updateCliente = await clientesModel.updateCliente(id, req.body);

    if (updateCliente.affectedRows === 0) {
      return res.json({ message: "não foi possivel realizar a atualização" });
    }

    return res.json({ message: "cliente alterado com ssussesso" });
  }

  async removeCliente(req, res) {
    const id = Number(req.params.id);

    const deleteCliente = await clientesModel.deleteCliente(id);

    if (deleteCliente.affectedRows === 0) {
      return res.json({ message: "não foi possivel realizar a remoção" });
    }

    return res.json({ message: "cliente deletado" });
  }
}

export default new ClientesController();
