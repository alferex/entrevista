import fs from "fs-extra";
import path from "path";
import { PDFDocument } from "pdf-lib";

export async function mergePDFs(pdfPaths: string[], outputDir: string, outputName: string) {
    await fs.ensureDir(outputDir);

    const mergedPdf = await PDFDocument.create();

    for (const pdfPatch of pdfPaths) {
        try {
            const pdfBytes = await fs.readFile(pdfPatch);
            const pdf = await PDFDocument.load(pdfBytes);
            const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
            copiedPages.forEach((page) => mergedPdf.addPage(page));
            console.log(`Adicionado: ${path.basename(pdfPatch)}`);
        } catch (error) {
            console.error(`Erro ao processar ${pdfPatch}:`, error);
        }
    }

    const finalPdfBytes = await mergedPdf.save();
    const outputPath = path.join(outputDir, outputName);
    await fs.writeFile(outputPath, finalPdfBytes);
    return outputPath;
}