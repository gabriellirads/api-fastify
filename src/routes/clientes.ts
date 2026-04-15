import { FastifyInstance } from "fastify";
import { pool } from "../db";

export async function clientesRoutes(app: FastifyInstance) {
  
  app.post("/clientes", async (request, reply) => {
    const { nome } = request.body as { nome: string };

    const result = await pool.query(
      "INSERT INTO clientes (nome) VALUES ($1) RETURNING *",
      [nome]
    )

    return result.rows[0];
  })

  app.get("/clientes", async () => {
    const result = await pool.query("SELECT * FROM clientes");
    return result.rows;
  });
}