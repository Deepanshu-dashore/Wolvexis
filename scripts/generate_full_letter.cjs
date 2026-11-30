const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

// Helper to wrap text cleanly
function wrapText(text, maxWidth, font, fontSize) {
  const words = text.split(' ');
  const lines = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    const width = font.widthOfTextAtSize(testLine, fontSize);
    if (width <= maxWidth) {
      currentLine = testLine;
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

async function generateLetter(data = {}) {
  const templatePath = path.join(__dirname, '..', 'public', 'offare-latter.pdf');
  const templateBytes = fs.readFileSync(templatePath);
  const pdfDoc = await PDFDocument.load(templateBytes);

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontOblique = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  const pages = pdfDoc.getPages();
  const page1 = pages[0];
  const page2 = pages[1];
  const { width, height } = page1.getSize(); // 595.28 x 841.89

  const primaryColor = rgb(0.04, 0.12, 0.27); // #0B1F44
  const textColor = rgb(0.12, 0.16, 0.22); // #1E293B
  const textMuted = rgb(0.28, 0.33, 0.41); // #475569
  const tableBorderColor = rgb(0.85, 0.88, 0.92); // #CBD5E1

  // Defaults
  const referenceId = data.referenceId || 'WOL-INT-2026-001';
  const issueDate = data.issueDate || new Date().toLocaleDateString('en-GB'); // DD/MM/YYYY
  const candidateName = data.candidateName || 'Aman Sharma';
  const candidateFirstName = candidateName.split(' ')[0] || 'Aman';
  const candidateAddress = data.candidateAddress || 'Madhya Pradesh, India';
  const candidateEmail = data.candidateEmail || 'aman.sharma@example.com';
  const candidatePhone = data.candidatePhone || '+91 98765 43210';
  const roleTitle = data.roleTitle || 'Frontend Developer Intern';
  const startDate = data.startDate || '15/06/2026';
  const endDate = data.endDate || '15/09/2026';
  const duration = data.duration || '12 Weeks (3 Months)';
  const workMode = data.workMode || 'Remote [India]';
  const workLocation = data.workLocation || 'Remote / Indore Engineering Hub';
  const compensation = data.compensation || 'Unpaid Practical Mentorship Track';
  const submissionDeadline = data.submissionDeadline || 'within 3 business days';

  // ==========================================
  // PAGE 1: OFFER & APPOINTMENT PARTICULARS
  // ==========================================
  const leftX = 48;
  const contentWidth = width - leftX * 2; // 499.28

  // 1. Reference & Issue Date Bar (giving plenty of breathing space below header line)
  const barY = 672;
  const barHeight = 24;
  page1.drawRectangle({
    x: leftX,
    y: barY - 6,
    width: contentWidth,
    height: barHeight,
    color: rgb(0.95, 0.96, 0.98),
    borderColor: rgb(0.88, 0.90, 0.94),
    borderWidth: 0.75,
  });

  page1.drawText(`REFERENCE | ${referenceId}`, {
    x: leftX + 12,
    y: barY + 2,
    size: 9,
    font: fontBold,
    color: primaryColor,
  });

  const dateStr = `ISSUE DATE | ${issueDate}`;
  const dateStrWidth = fontBold.widthOfTextAtSize(dateStr, 9);
  page1.drawText(dateStr, {
    x: leftX + contentWidth - dateStrWidth - 12,
    y: barY + 2,
    size: 9,
    font: fontBold,
    color: primaryColor,
  });

  // 2. To: Block
  let curY = 632;
  page1.drawText('To,', {
    x: leftX,
    y: curY,
    size: 9.5,
    font: fontBold,
    color: textColor,
  });

  curY -= 15;
  page1.drawText(candidateName, {
    x: leftX,
    y: curY,
    size: 10,
    font: fontBold,
    color: textColor,
  });

  curY -= 14;
  page1.drawText(candidateAddress, {
    x: leftX,
    y: curY,
    size: 8.8,
    font: fontRegular,
    color: textMuted,
  });

  curY -= 14;
  page1.drawText(`${candidateEmail} | ${candidatePhone}`, {
    x: leftX,
    y: curY,
    size: 8.8,
    font: fontRegular,
    color: textMuted,
  });

  // 3. Subject Line
  curY -= 22;
  page1.drawText(`SUBJECT: INTERNSHIP APPOINTMENT - ${roleTitle.toUpperCase()}`, {
    x: leftX,
    y: curY,
    size: 10,
    font: fontBold,
    color: primaryColor,
  });

  // 4. Salutation
  curY -= 18;
  page1.drawText(`Dear ${candidateFirstName},`, {
    x: leftX,
    y: curY,
    size: 9.5,
    font: fontBold,
    color: textColor,
  });

  // 5. Intro Paragraph
  curY -= 16;
  const introText = 'We are pleased to offer you an internship with Wolvexis Technologies in the role stated below. This letter confirms the key details of your internship and should be read together with the Internship Agreement on page 2.';
  const introLines = wrapText(introText, contentWidth, fontRegular, 9.2);
  for (const line of introLines) {
    page1.drawText(line, {
      x: leftX,
      y: curY,
      size: 9.2,
      font: fontRegular,
      color: textColor,
    });
    curY -= 13.5;
  }

  // 6. INTERNSHIP PARTICULARS Table
  curY -= 12;
  page1.drawText('INTERNSHIP PARTICULARS', {
    x: leftX,
    y: curY,
    size: 9.5,
    font: fontBold,
    color: primaryColor,
  });

  curY -= 8;
  const tableTopY = curY;
  const tableRows = [
    { label: 'Internship Role', val: roleTitle },
    { label: 'Start Date', val: startDate },
    { label: 'End Date', val: endDate },
    { label: 'Duration', val: duration },
    { label: 'Work Mode', val: workMode },
    { label: 'Work Location', val: workLocation },
    { label: 'Compensation', val: compensation },
  ];

  const col1Width = 145;
  const col2Width = contentWidth - col1Width;
  const rowHeight = 22; // Comfortable height for readability
  const tableHeight = tableRows.length * rowHeight;

  // Draw table outer border
  page1.drawRectangle({
    x: leftX,
    y: tableTopY - tableHeight,
    width: contentWidth,
    height: tableHeight,
    borderColor: tableBorderColor,
    borderWidth: 0.85,
  });

  // Vertical divider
  page1.drawLine({
    start: { x: leftX + col1Width, y: tableTopY },
    end: { x: leftX + col1Width, y: tableTopY - tableHeight },
    color: tableBorderColor,
    thickness: 0.85,
  });

  // Draw rows
  tableRows.forEach((row, i) => {
    const rowY = tableTopY - (i + 1) * rowHeight;

    // Horizontal line
    if (i < tableRows.length - 1) {
      page1.drawLine({
        start: { x: leftX, y: rowY },
        end: { x: leftX + contentWidth, y: rowY },
        color: tableBorderColor,
        thickness: 0.85,
      });
    }

    // Label
    page1.drawText(row.label, {
      x: leftX + 10,
      y: rowY + 7,
      size: 9,
      font: fontBold,
      color: primaryColor,
    });

    // Value
    page1.drawText(row.val, {
      x: leftX + col1Width + 10,
      y: rowY + 7,
      size: 9,
      font: fontRegular,
      color: textColor,
    });
  });

  curY = tableTopY - tableHeight - 16;

  // 7. Middle Paragraph
  const midText1 = 'During the internship, you will take part in role-related practical assignments and supervised learning activities, with the aim of developing relevant technical and professional skills. The specific activities will be communicated during onboarding.';
  const midLines1 = wrapText(midText1, contentWidth, fontRegular, 9.2);
  for (const line of midLines1) {
    page1.drawText(line, {
      x: leftX,
      y: curY,
      size: 9.2,
      font: fontRegular,
      color: textColor,
    });
    curY -= 13.5;
  }

  // 8. Acceptance notice
  curY -= 8;
  const noticeText = `Please review the agreement on the following page. To confirm your acceptance, sign the candidate acceptance section and return a copy by ${submissionDeadline}.`;
  const noticeLines = wrapText(noticeText, contentWidth, fontRegular, 9.2);
  for (const line of noticeLines) {
    page1.drawText(line, {
      x: leftX,
      y: curY,
      size: 9.2,
      font: fontRegular,
      color: textColor,
    });
    curY -= 13.5;
  }

  // 9. Closing
  curY -= 8;
  page1.drawText('We look forward to welcoming you to Wolvexis Technologies.', {
    x: leftX,
    y: curY,
    size: 9.2,
    font: fontRegular,
    color: textColor,
  });

  curY -= 16;
  page1.drawText('Sincerely,', {
    x: leftX,
    y: curY,
    size: 9.5,
    font: fontRegular,
    color: textColor,
  });

  // Right Sign-off block - directly above the signature graphic at Y = 100-135
  const signX = leftX + 310;
  page1.drawText('For WOLVEXIS TECHNOLOGIES', {
    x: signX,
    y: 148,
    size: 9,
    font: fontBold,
    color: primaryColor,
  });

  // ==========================================
  // PAGE 2: TERMS AND CONDITIONS (9 CLAUSES)
  // ==========================================
  // Header line is at Y ~ 726, start title comfortably at Y = 660 for plenty of top space
  let p2Y = 660;

  // Title
  page2.drawText('INTERNSHIP TERMS AND CONDITIONS', {
    x: leftX,
    y: p2Y,
    size: 11.5,
    font: fontBold,
    color: primaryColor,
  });

  // Subtle separator line below title
  p2Y -= 8;
  page2.drawLine({
    start: { x: leftX, y: p2Y },
    end: { x: leftX + contentWidth, y: p2Y },
    color: rgb(0.82, 0.86, 0.90),
    thickness: 0.75,
  });

  p2Y -= 15;

  const conditions = [
    {
      title: '1. Participation and conduct',
      text: "The candidate agrees to take part in the agreed learning activities, complete assigned tasks responsibly, communicate progress when required, and follow the Company's lawful conduct, safety and information-security policies."
    },
    {
      title: '2. Confidentiality and data protection',
      text: 'Non-public Company, client and user information accessed during the internship must remain confidential. It must not be disclosed, copied or used for unauthorized purposes. Any suspected loss or unauthorized access must be reported promptly. This obligation continues after the internship, subject to applicable law.'
    },
    {
      title: '3. Work product and intellectual property',
      text: 'Work created as part of the internship must be handled under the applicable written intellectual-property terms. Company or client work must not be published, shared or reused without prior written permission. Any required separate IP agreement will be provided for review.'
    },
    {
      title: '4. Company resources',
      text: 'Company accounts, systems, documents and credentials may be used only for authorized internship purposes. On completion or termination, Company property and information must be returned or securely deleted as reasonably instructed.'
    },
    {
      title: '5. Compensation and expenses',
      text: 'Any stipend or compensation will be as stated on page 1. Approved expenses or changes must be confirmed in writing. An unpaid arrangement must be genuinely educational, appropriately supervised and compliant with applicable law. Nothing in this agreement waives statutory rights.'
    },
    {
      title: '6. Completion and certificate',
      text: 'Completion will be assessed against the communicated duration, learning activities and agreed deliverables. A certificate may be issued after satisfactory completion. A certificate or future employment is not guaranteed.'
    },
    {
      title: '7. Duration and termination',
      text: 'Either party may end the internship by giving 7 days written notice. The Company may end it earlier for serious misconduct, confidentiality or security breaches, or other reasonable grounds. Any applicable payments and legal obligations will be handled as required by law.'
    },
    {
      title: '8. No guarantee of employment',
      text: 'This internship does not guarantee a job or future engagement. Any employment opportunity will require a separate selection process and written offer. The legal nature of the relationship depends on the actual arrangement and applicable law.'
    },
    {
      title: '9. CANDIDATE DECLARATION AND ACCEPTANCE',
      text: 'I confirm that the information I have provided is accurate to the best of my knowledge. I have read and understood this document, had an opportunity to ask questions, and agree to its lawful and applicable terms. I understand that this internship does not guarantee future employment and does not limit rights that cannot lawfully be excluded.'
    }
  ];

  for (const clause of conditions) {
    // Title: 9.2 pt bold
    page2.drawText(clause.title, {
      x: leftX,
      y: p2Y,
      size: 9.2,
      font: fontBold,
      color: primaryColor,
    });
    p2Y -= 11.5;

    // Body: 8.5 pt regular with 11.5 pt line height
    const lines = wrapText(clause.text, contentWidth, fontRegular, 8.5);
    for (const l of lines) {
      page2.drawText(l, {
        x: leftX,
        y: p2Y,
        size: 8.5,
        font: fontRegular,
        color: textColor,
      });
      p2Y -= 11.5;
    }
    p2Y -= 7.5; // Gap between clauses
  }

  // Draw Candidate details onto Candidate Signature area on Page 2
  // Labels on template: Name: (y: ~73), Designation: (y: ~62), Date: (y: ~51)
  page2.drawText(candidateName, {
    x: leftX + 35,
    y: 73,
    size: 8,
    font: fontBold,
    color: primaryColor,
  });

  page2.drawText(roleTitle, {
    x: leftX + 62,
    y: 62,
    size: 8,
    font: fontRegular,
    color: primaryColor,
  });

  page2.drawText(issueDate, {
    x: leftX + 28,
    y: 51,
    size: 8,
    font: fontRegular,
    color: primaryColor,
  });

  console.log('Final p2Y on Page 2:', p2Y);
  console.log('Final curY on Page 1:', curY);

  console.log('Final p2Y on Page 2:', p2Y);
  console.log('Final curY on Page 1:', curY);

  console.log('Final p2Y on Page 2:', p2Y);
  console.log('Final curY on Page 1:', curY);

  // Draw Candidate details onto Candidate Signature area on Page 2
  // Candidate signature block is on the bottom left (x: ~62, y: ~70-100)
  // Let's print candidate name, role, date into the placeholder lines:
  page2.drawText(candidateName, {
    x: leftX + 45,
    y: 84,
    size: 7.5,
    font: fontBold,
    color: primaryColor,
  });

  page2.drawText(roleTitle, {
    x: leftX + 70,
    y: 73,
    size: 7.5,
    font: fontRegular,
    color: primaryColor,
  });

  page2.drawText(issueDate, {
    x: leftX + 35,
    y: 62,
    size: 7.5,
    font: fontRegular,
    color: primaryColor,
  });

  const finalPdfBytes = await pdfDoc.save();
  fs.writeFileSync(path.join(__dirname, '..', 'public', 'generated-offer-letter.pdf'), finalPdfBytes);
  console.log('Successfully generated public/generated-offer-letter.pdf');
}

generateLetter().catch(console.error);
