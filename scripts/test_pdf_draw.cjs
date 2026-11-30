const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

async function testPdfDraw() {
  const templatePath = path.join(__dirname, '..', 'public', 'offare-latter.pdf');
  const templateBytes = fs.readFileSync(templatePath);
  const pdfDoc = await PDFDocument.load(templateBytes);

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontOblique = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  const pages = pdfDoc.getPages();
  const page1 = pages[0];
  const page2 = pages[1];
  const { width, height } = page1.getSize();

  // Test draw reference bar on Page 1
  // In PDF coordinates, (0,0) is bottom-left. Height is 841.89.
  // Top header ends around y = 740.
  // Reference bar background pill:
  const barY = 720;
  page1.drawRectangle({
    x: 42,
    y: barY - 6,
    width: width - 84,
    height: 22,
    color: rgb(0.95, 0.96, 0.98),
  });

  page1.drawText('REFERENCE | WOL-INT-2026-001', {
    x: 52,
    y: barY,
    size: 8.5,
    font: fontBold,
    color: rgb(0.1, 0.15, 0.28),
  });

  page1.drawText('ISSUE DATE | 12-01-2026', {
    x: 430,
    y: barY,
    size: 8.5,
    font: fontBold,
    color: rgb(0.1, 0.15, 0.28),
  });

  const modifiedBytes = await pdfDoc.save();
  fs.writeFileSync(path.join(__dirname, '..', 'public', 'test-output.pdf'), modifiedBytes);
  console.log('Successfully wrote public/test-output.pdf');
}

testPdfDraw().catch(console.error);
