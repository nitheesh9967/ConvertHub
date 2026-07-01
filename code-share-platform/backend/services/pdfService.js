const { PDFDocument, rgb, StandardFonts, degrees } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

const getOutputDir = () => {
  const dir = path.join(__dirname, '..', 'uploads', 'converted');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
};

const mergePDFs = async (filePaths) => {
  const mergedPdf = await PDFDocument.create();
  for (const filePath of filePaths) {
    const pdfBytes = fs.readFileSync(filePath);
    const pdf = await PDFDocument.load(pdfBytes);
    const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
    pages.forEach((page) => mergedPdf.addPage(page));
  }
  const outputName = `merged-${Date.now()}.pdf`;
  const outputPath = path.join(getOutputDir(), outputName);
  const bytes = await mergedPdf.save();
  fs.writeFileSync(outputPath, bytes);
  return { outputPath, outputName };
};

const splitPDF = async (filePath, ranges) => {
  const pdfBytes = fs.readFileSync(filePath);
  const pdf = await PDFDocument.load(pdfBytes);
  const totalPages = pdf.getPageCount();
  const results = [];

  // Normalize ranges to always be array of { start, end }
  const normalizedRanges = ranges.map(r => {
    if (Array.isArray(r)) {
      return { start: r[0], end: r[1] };
    }
    return r;
  });

  for (let i = 0; i < normalizedRanges.length; i++) {
    const { start, end } = normalizedRanges[i];
    const newPdf = await PDFDocument.create();
    const pageIndices = [];
    for (let p = Math.max(0, start - 1); p < Math.min(totalPages, end); p++) {
      pageIndices.push(p);
    }
    const pages = await newPdf.copyPages(pdf, pageIndices);
    pages.forEach((page) => newPdf.addPage(page));
    const outputName = `split-${i + 1}-${Date.now()}.pdf`;
    const outputPath = path.join(getOutputDir(), outputName);
    const bytes = await newPdf.save();
    fs.writeFileSync(outputPath, bytes);
    results.push({ outputPath, outputName });
  }
  return results;
};

const rotatePDF = async (filePath, angle) => {
  const pdfBytes = fs.readFileSync(filePath);
  const pdf = await PDFDocument.load(pdfBytes);
  const pages = pdf.getPages();
  pages.forEach((page) => {
    const currentRotation = page.getRotation().angle;
    page.setRotation(degrees(currentRotation + angle));
  });
  const outputName = `rotated-${Date.now()}.pdf`;
  const outputPath = path.join(getOutputDir(), outputName);
  const bytes = await pdf.save();
  fs.writeFileSync(outputPath, bytes);
  return { outputPath, outputName };
};

const addWatermark = async (filePath, text) => {
  const pdfBytes = fs.readFileSync(filePath);
  const pdf = await PDFDocument.load(pdfBytes);
  const font = await pdf.embedFont(StandardFonts.HelveticaBold);
  const pages = pdf.getPages();
  pages.forEach((page) => {
    const { width, height } = page.getSize();
    page.drawText(text, {
      x: width / 4,
      y: height / 2,
      size: 50,
      font,
      color: rgb(0.75, 0.75, 0.75),
      opacity: 0.3,
      rotate: degrees(45),
    });
  });
  const outputName = `watermarked-${Date.now()}.pdf`;
  const outputPath = path.join(getOutputDir(), outputName);
  const bytes = await pdf.save();
  fs.writeFileSync(outputPath, bytes);
  return { outputPath, outputName };
};

const removePages = async (filePath, pagesToRemove) => {
  const pdfBytes = fs.readFileSync(filePath);
  const pdf = await PDFDocument.load(pdfBytes);
  const newPdf = await PDFDocument.create();
  const totalPages = pdf.getPageCount();
  const removeSet = new Set(pagesToRemove.map((p) => p - 1));
  const keepIndices = [];
  for (let i = 0; i < totalPages; i++) {
    if (!removeSet.has(i)) keepIndices.push(i);
  }
  const pages = await newPdf.copyPages(pdf, keepIndices);
  pages.forEach((page) => newPdf.addPage(page));
  const outputName = `removed-${Date.now()}.pdf`;
  const outputPath = path.join(getOutputDir(), outputName);
  const bytes = await newPdf.save();
  fs.writeFileSync(outputPath, bytes);
  return { outputPath, outputName };
};

const imageToPdf = async (imagePaths) => {
  const pdf = await PDFDocument.create();
  for (const imgPath of imagePaths) {
    const imgBytes = fs.readFileSync(imgPath);
    const ext = path.extname(imgPath).toLowerCase();
    let image;
    if (ext === '.png') {
      image = await pdf.embedPng(imgBytes);
    } else {
      image = await pdf.embedJpg(imgBytes);
    }
    const page = pdf.addPage([image.width, image.height]);
    page.drawImage(image, {
      x: 0, y: 0,
      width: image.width, height: image.height,
    });
  }
  const outputName = `images-to-pdf-${Date.now()}.pdf`;
  const outputPath = path.join(getOutputDir(), outputName);
  const bytes = await pdf.save();
  fs.writeFileSync(outputPath, bytes);
  return { outputPath, outputName };
};

const textStringToPdf = async (text, outputNamePrefix = 'text-to-pdf') => {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  
  const lines = text.split(/\r?\n/);
  const margin = 50;
  const fontSize = 11;
  const lineSpacing = 15;
  
  let page = pdf.addPage([595.28, 841.89]);
  const { width, height } = page.getSize();
  let y = height - margin;
  
  for (const line of lines) {
    if (y < margin + lineSpacing) {
      page = pdf.addPage([595.28, 841.89]);
      y = height - margin;
    }
    // Pre-sanitize common copy-paste unicode characters that standard fonts can't encode
    let cleanLine = line
      .replace(/[\x00-\x09\x0B-\x1F\x7F-\x9F]/g, '')
      .replace(/→/g, '->')
      .replace(/←/g, '<-')
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'")
      .replace(/[–—]/g, '-')
      .replace(/[•●]/g, '*');

    try {
      page.drawText(cleanLine, {
        x: margin,
        y,
        size: fontSize,
        font,
        color: rgb(0.1, 0.1, 0.1),
      });
    } catch (e) {
      // Fallback: strip any remaining non-printable ASCII characters and replace with '?'
      const asciiOnlyLine = cleanLine.replace(/[^\x20-\x7E]/g, '?');
      try {
        page.drawText(asciiOnlyLine, {
          x: margin,
          y,
          size: fontSize,
          font,
          color: rgb(0.1, 0.1, 0.1),
        });
      } catch (fallbackErr) {
        console.warn("Failed drawing text line fallback:", asciiOnlyLine, fallbackErr);
      }
    }
    y -= lineSpacing;
  }
  
  const outputName = `${outputNamePrefix}-${Date.now()}.pdf`;
  const outputPath = path.join(getOutputDir(), outputName);
  const bytes = await pdf.save();
  fs.writeFileSync(outputPath, bytes);
  return { outputPath, outputName };
};

const txtToPdf = async (filePath) => {
  const text = fs.readFileSync(filePath, 'utf-8');
  return textStringToPdf(text, 'text-to-pdf');
};

const docxToPdf = async (filePath) => {
  const mammoth = require('mammoth');
  const result = await mammoth.extractRawText({ path: filePath });
  const text = result.value;
  return textStringToPdf(text, 'docx-to-pdf');
};

const pdfToDocx = async (filePath) => {
  const fs = require('fs');
  const { PDFParse } = require('pdf-parse');
  const { Document, Packer, Paragraph, TextRun } = require('docx');
  
  const dataBuffer = fs.readFileSync(filePath);
  const uint8 = new Uint8Array(dataBuffer.buffer, dataBuffer.byteOffset, dataBuffer.byteLength);
  const p = new PDFParse(uint8);
  const data = await p.getText();
  const text = data.text || '';
  
  const lines = text.split(/\r?\n/);
  const docParagraphs = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed) {
      docParagraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: trimmed,
              font: 'Arial',
              size: 22,
            }),
          ],
          spacing: {
            after: 120,
          },
        })
      );
    }
  }
  
  const doc = new Document({
    sections: [{
      properties: {},
      children: docParagraphs.length > 0 ? docParagraphs : [new Paragraph({ children: [new TextRun("")] })],
    }],
  });
  
  const outputName = `pdf-to-word-${Date.now()}.docx`;
  const outputPath = path.join(getOutputDir(), outputName);
  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(outputPath, buffer);
  
  return { outputPath, outputName };
};

module.exports = { mergePDFs, splitPDF, rotatePDF, addWatermark, removePages, imageToPdf, txtToPdf, docxToPdf, pdfToDocx };

