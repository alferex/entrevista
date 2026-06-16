import fs from "fs-extra";
import {config} from "../config";
import { extractFiles } from "./extractor";
import { dowloadFiles } from "./dowloader";
import { mergePDFs } from "./merger";

export async function runCrawler() {
    await fs.emptyDir(config.downloadsDir);
    await fs.emptyDir(config.outputDir);

    const files = await extractFiles(config.targetUrl);

    console.log("Arquivos encontrados");
    console.table(files);

    const downloadedFiles = await dowloadFiles(files, config.downloadsDir);

    if (downloadedFiles.length === 0) {
        throw new Error("Nenhum arquivo foi baixado. Verifique os logs para mais detalhes.");
    }

    return mergePDFs(downloadedFiles, config.outputDir, config.mergedFileName);
}