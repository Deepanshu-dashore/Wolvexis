const fs = require('fs');
const path = require('path');

// Let's check text objects on Page 2 in offare-latter.pdf
async function findTextPositions() {
  const filePath = path.join(__dirname, '..', 'public', 'offare-latter.pdf');
  const buf = fs.readFileSync(filePath);
  const str = buf.toString('latin1');
  
  // Search for "Candidate Signature"
  const idx = str.indexOf('Candidate Signature');
  console.log('Candidate Signature found in PDF stream:', idx !== -1);
  if (idx !== -1) {
    console.log('Surrounding stream:', str.substring(idx - 100, idx + 200));
  }
}

findTextPositions();
