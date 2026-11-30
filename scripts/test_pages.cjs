const { PDFDocument } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

async function checkPdfPages() {
  const filePath = path.join(__dirname, '..', 'public', 'offare-latter.pdf');
  const bytes = fs.readFileSync(filePath);
  const pdfDoc = await PDFDocument.load(bytes);
  console.log('Page 1:', pdfDoc.getPage(0).getSize());
  console.log('Page 2:', pdfDoc.getPage(1).getSize());
}
checkPdfPages().catch(console.error);
