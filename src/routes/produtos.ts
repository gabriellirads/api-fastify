import { FastifyInstance } from "fastify";
import { pool } from "../db";

export async function produtosRoutes(app: FastifyInstance) {


  app.post("/produtos", async (request) => {
    const { nome, preco } = request.body as {
      nome: string;
      preco: number;

    }


    const result = await pool.query(
      "INSERT INTO produtos (nome, preco) VALUES ($1, $2) RETURNING *",
      [nome, preco]
    );

    return result.rows[0];
  });

  app.get("/produtos", async () => {
    const result = await pool.query("SELECT * FROM produtos");
    return result.rows;
  });
}