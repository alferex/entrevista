import axios from "axios";
import * as cheerio from "cheerio";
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

    $("li").each((_, element) => {
        const link = $(element).find("a[href]").first();
        const href = link.attr("href");
        
        if (!href) return;

        const fullUrl = new URL(href, pageUrl).toString()
        const itemText = $(element).clone().children("a").remove().end().text().trim();
        const textMatch = itemText.match(/^(\d+)\s*-\s*(.+)$/);

        const code = link.attr("codigo") || textMatch?.[1] || null;
        const name = textMatch?.[2]?.trim() || itemText || href;

        files.push({
            code,
            name,
            url: fullUrl,
        });
    });
    
    return files;
}
