const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

async function generateSample() {
  const templatePath = path.join(__dirname, '..', 'public', 'offare-latter.pdf');
  const templateBytes = fs.readFileSync(templatePath);
  const pdfDoc = await PDFDocument.load(templateBytes);

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const pages = pdfDoc.getPages();
  const page1 = pages[0];
  const page2 = pages[1];
  const { width, height } = page1.getSize(); // 595.28 x 841.89

  console.log(`Page dimensions: ${width} x ${height}`);
  
  // Test writing on Page 1 and Page 2
}

generateSample().catch(console.error);
