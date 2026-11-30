const { PDFDocument, PDFName } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

async function checkResources() {
  const filePath = path.join(__dirname, '..', 'public', 'offare-latter.pdf');
  const bytes = fs.readFileSync(filePath);
  const pdfDoc = await PDFDocument.load(bytes);
  
  for (let i = 0; i < pdfDoc.getPageCount(); i++) {
    const page = pdfDoc.getPage(i);
    const { node } = page;
    const resources = node.Resources();
    const xObject = resources ? resources.lookup(PDFName.of('XObject')) : null;
    console.log(`Page ${i + 1} has XObject:`, !!xObject);
    if (xObject) {
      console.log(`Page ${i + 1} XObject keys:`, xObject.dict ? Array.from(xObject.dict.keys()).map(k => k.toString()) : 'none');
    }
  }
}
checkResources().catch(console.error);
