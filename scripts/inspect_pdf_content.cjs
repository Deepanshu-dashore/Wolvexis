const fs = require('fs');
const path = require('path');

async function testPdf() {
  const filePath = path.join(__dirname, '..', 'public', 'offare-latter.pdf');
  const buf = fs.readFileSync(filePath);
  const str = buf.toString('latin1');
  console.log('PDF Length:', buf.length);
  const hasText1 = str.includes('INTERNSHIP PARTICULARS');
  const hasText2 = str.includes('Participation and conduct');
  const hasImages = str.includes('/Image');
  console.log('Contains INTERNSHIP PARTICULARS:', hasText1);
  console.log('Contains Participation and conduct:', hasText2);
  console.log('Contains Images:', hasImages);
}
testPdf();
