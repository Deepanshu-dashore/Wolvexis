const { PDFDocument } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

async function inspectPages() {
  const filePath = path.join(__dirname, '..', 'public', 'offare-latter.pdf');
  const bytes = fs.readFileSync(filePath);
  const pdfDoc = await PDFDocument.load(bytes);
  console.log('Total pages in template:', pdfDoc.getPageCount());
  
  // Save page 1 and page 2 separately or inspect their objects
  for (let i = 0; i < pdfDoc.getPageCount(); i++) {
    const page = pdfDoc.getPage(i);
    console.log(`Page ${i + 1} size:`, page.getSize());
  }
}

inspectPages().catch(console.error);
