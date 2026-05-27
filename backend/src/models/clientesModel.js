import pool from "../db/database.js";

class ClientesModel {
  async showClientes() {
    const [rows] = await pool.execute("select * from clientes;");
    return rows;

    // return new Promise((resolve, reject) => {
    //   pool.execute("select * from clientes;", (error, result) => {
    //     if (error) return reject("erro no db");
    //     console.log(result);

    //     return resolve(result);
    //   });
    });
  }

  async getClienteByEmail(email) {
    const [row] = await pool.execute(
      "select * from clientes where email = ?;",
      [email]
    );

    return row;
  }

  async createCliente(clienteData) {
    const { nome, email, telefone, cidade, estado } = clienteData;

    const [row] = await pool.execute(
      "insert into clientes (nome, email, telefone, cidade, estado) values (?,?,?,?,?);",
      [nome, email, telefone, cidade, estado]
    );

    return row;
  }

  async updateCliente(id, clienteData) {
    const { nome, email, telefone, cidade, estado } = clienteData;

    const [row] = await pool.execute(
      `
        update clientes set 
          nome = ?, 
          email = ?, 
          telefone = ?, 
          cidade = ?, 
          estado = ? 
        where id_cliente = ?;
      `,
      [nome, email, telefone, cidade, estado, id]
    );

    return row;
  }

  async deleteCliente(id) {
    const [row] = await pool.execute(
      "delete from clientes where id_cliente = ?;",
      [id]
    );

    return row;
  }
}

export default new ClientesModel();
