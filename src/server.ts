import express from "express";
import routes from "./routes";
import { config } from "./config";

const app = express();

app.use(routes);

app.listen(config.port, () => {
  console.log(`Servidor rodando em http://localhost:${config.port}`);
});