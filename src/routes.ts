import { Router } from "express";
import path from "path";
import { runCrawler } from "./services/crawler";

const router = Router();

router.get("/", (_, res) => {
  res.json({
    message: "API de crawling funcionando",
    endpoints: ["/download"],
  });
});

router.get("/download", async (_, res) => {
  try {
    const filePath = await runCrawler();

    return res.download(path.resolve(filePath), "arquivos-unificados.pdf");
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Erro ao gerar arquivo unificado.",
    });
  }
});

export default router;