import Fastify from "fastify";
import { clientesRoutes } from "./routes/clientes";
import { produtosRoutes } from "./routes/produtos";

const app = Fastify();

app.register(clientesRoutes);
app.register(produtosRoutes);


app.listen({ port: 3000 }, () => {
  console.log("Servidor rodando em http://localhost:3000");
});