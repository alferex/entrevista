import axios from "axios";
import * as cheerio from "cheerio";
import inspector = require("inspector");
import { URL } from "url";

export type FileInfo = {
    code: string | null;
    name: string;
    url: string;
};

export async function extractFiles(pageUrl: string): Promise<FileInfo[]> {
    const { data } = await axios.get(pageUrl, { timeout: 10000 })

    const $ = cheerio.load(data);
    const files: FileInfo[] = [];

    $("a").each((_, element) => {
        const href = $(element).attr("href");
        const text = $(element).text().trim();
        
        if (!href) return;

        const fullUrl = new URL(href, pageUrl).toString()

        const codeMatch = text.match(/\d+/);
        const code = codeMatch ? codeMatch[0] : null;

        files.push({
            code,
            name: text || href,
            url: fullUrl,
        });
    });
    
    return files;
}