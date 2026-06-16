import axios from "axios";
import fs from "fs-extra";
import path from "path"
import { FileInfo } from "./extractor";

export async function dowloadFiles(files: FileInfo[], downloadDir: string) {
    await fs.ensureDir(downloadDir);

    const dowloadedPaths: string[] = [];

    for (const file of files) {
        try{   
            const fileName = path.basename(new URL(file.url).pathname);
            const filePath = path.join(downloadDir, fileName);

            const response = await axios.get(file.url, { responseType: "arraybuffer", timeout: 15000 });

            await fs.writeFile(filePath, response.data);
            dowloadedPaths.push(filePath);
            
            console.log(`Baixado: ${fileName}`);
        } catch (error) {
            console.error(`Erro ao baixar ${file.url}:`, error);
        }
    }
    return dowloadedPaths;
}