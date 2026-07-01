const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');
const { txtToPdf, docxToPdf, pdfToDocx } = require('./pdfService');

const getOutputDir = () => {
  const dir = path.join(__dirname, '..', 'uploads', 'converted');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
};

const convertDocument = (inputPath, outputFormat) => {
  const ext = path.extname(inputPath).toLowerCase();
  
  // Pure JS fallback for TXT -> PDF (no LibreOffice required)
  if (ext === '.txt' && outputFormat.toLowerCase() === 'pdf') {
    return txtToPdf(inputPath);
  }

  return new Promise((resolve, reject) => {
    const outputDir = getOutputDir();
    const cmd = `soffice --headless --convert-to ${outputFormat} --outdir "${outputDir}" "${inputPath}"`;
    exec(cmd, { timeout: 60000 }, (error, stdout, stderr) => {
      if (error) {
        // If soffice failed and it's a docx file converting to pdf, run mammoth fallback
        if (ext === '.docx' && outputFormat.toLowerCase() === 'pdf') {
          return docxToPdf(inputPath)
            .then(resolve)
            .catch((fallbackErr) => {
              reject(new Error(`Document conversion failed. Fallback error: ${fallbackErr.message}`));
            });
        }
        
        // If soffice failed and it's a pdf file converting to docx, run pdfToDocx fallback
        if (ext === '.pdf' && (outputFormat.toLowerCase() === 'docx' || outputFormat.toLowerCase() === 'doc')) {
          return pdfToDocx(inputPath)
            .then(resolve)
            .catch((fallbackErr) => {
              reject(new Error(`Document conversion failed. Fallback error: ${fallbackErr.message}`));
            });
        }

        return reject(new Error(`Document conversion failed. To convert Office documents (Word/Excel/PowerPoint) to PDF, please install LibreOffice on your server.`));
      }
      const baseName = path.basename(inputPath, path.extname(inputPath));
      const outputName = `${baseName}.${outputFormat}`;
      const outputPath = path.join(outputDir, outputName);
      if (!fs.existsSync(outputPath)) {
        return reject(new Error('Conversion completed but output file not found.'));
      }
      resolve({ outputPath, outputName });
    });
  });
};

module.exports = { convertDocument };

