import { PDFDocument, rgb } from "pdf-lib"
import fontkit from "@pdf-lib/fontkit"
import fs from "fs"
import path from "path"

export interface InternshipCertificateData {
  certificateId: string
  candidateName: string
  trackTitle: string
  internshipPeriod?: string
  issueDate?: string
}

export async function generateInternshipCertificatePdf(
  data: InternshipCertificateData
): Promise<Uint8Array> {
  const templatePath = path.join(process.cwd(), "public", "Internship Certificate.pdf")
  const templateBytes = fs.readFileSync(templatePath)
  const pdfDoc = await PDFDocument.load(templateBytes)
  pdfDoc.registerFontkit(fontkit)

  const fontsDir = path.join(process.cwd(), "lib", "pdf", "fonts")
  const yellowtailBytes = fs.readFileSync(path.join(fontsDir, "Yellowtail-Regular.ttf"))
  const notoRegularBytes = fs.readFileSync(
    path.join(fontsDir, "NotoSerifEthiopic-Condensed-Regular.ttf")
  )
  const notoBoldBytes = fs.readFileSync(
    path.join(fontsDir, "NotoSerifEthiopic-Condensed-Bold.ttf")
  )

  const fontYellowtail = await pdfDoc.embedFont(yellowtailBytes)
  const fontNotoRegular = await pdfDoc.embedFont(notoRegularBytes)
  const fontNotoBold = await pdfDoc.embedFont(notoBoldBytes)

  const page = pdfDoc.getPages()[0]
  const { width } = page.getSize() // 595.28 x 841.89

  const goldColor = rgb(0.73, 0.56, 0.19) // #BA8F30 matching template gold script
  const navyColor = rgb(0.05, 0.09, 0.39) // #0D1763 matching template deep navy
  const darkText = rgb(0.12, 0.15, 0.2)
  const mutedSlate = rgb(0.38, 0.43, 0.5)

  const candidateName = (data.candidateName || "Candidate Name").trim()
  const trackTitle = (data.trackTitle || "Full-Stack Developer Internship").trim()
  const internshipPeriod = (
    data.internshipPeriod || "Completed Structured Mentorship Cohort"
  ).trim()
  const issueDate = (
    data.issueDate ||
    new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
  ).trim()
  const certificateId = (data.certificateId || "WVX-2026-INT-0001").trim()

  // 1. Candidate Name slot — Yellowtail cursive script (Y ~ 444)
  let nameFontSize = 34
  const maxNameWidth = width - 150
  while (
    fontYellowtail.widthOfTextAtSize(candidateName, nameFontSize) > maxNameWidth &&
    nameFontSize > 18
  ) {
    nameFontSize -= 1
  }
  const nameWidth = fontYellowtail.widthOfTextAtSize(candidateName, nameFontSize)
  page.drawText(candidateName, {
    x: (width - nameWidth) / 2,
    y: 444,
    size: nameFontSize,
    font: fontYellowtail,
    color: goldColor,
  })

  // 2. Internship Track / Role Title slot — Noto Serif Ethiopic Condensed Bold (15.5pt)
  let trackFontSize = 15.5
  const maxTrackWidth = width - 150
  while (
    fontNotoBold.widthOfTextAtSize(trackTitle, trackFontSize) > maxTrackWidth &&
    trackFontSize > 11
  ) {
    trackFontSize -= 0.5
  }
  const trackWidth = fontNotoBold.widthOfTextAtSize(trackTitle, trackFontSize)
  page.drawText(trackTitle, {
    x: (width - trackWidth) / 2,
    y: 356,
    size: trackFontSize,
    font: fontNotoBold,
    color: navyColor,
  })

  // 3. Internship Period slot — Noto Serif Ethiopic Condensed (+1 size -> 13.5pt)
  const periodPrefix = "Internship Period: "
  const periodFontSize = 13.5
  const prefixWidth = fontNotoBold.widthOfTextAtSize(periodPrefix, periodFontSize)
  const valueWidth = fontNotoRegular.widthOfTextAtSize(internshipPeriod, periodFontSize)
  const totalPeriodWidth = prefixWidth + valueWidth
  const periodStartX = (width - totalPeriodWidth) / 2

  page.drawText(periodPrefix, {
    x: periodStartX,
    y: 299,
    size: periodFontSize,
    font: fontNotoBold,
    color: navyColor,
  })
  page.drawText(internshipPeriod, {
    x: periodStartX + prefixWidth,
    y: 299,
    size: periodFontSize,
    font: fontNotoRegular,
    color: darkText,
  })

  // 4. Date of Issue slot — Noto Serif Ethiopic Condensed (+1 size -> 13.5pt, centered above X=109.5)
  let dateFontSize = 13.5
  while (fontNotoRegular.widthOfTextAtSize(issueDate, dateFontSize) > 118 && dateFontSize > 10) {
    dateFontSize -= 0.5
  }
  const dateWidth = fontNotoRegular.widthOfTextAtSize(issueDate, dateFontSize)
  page.drawText(issueDate, {
    x: 109.5 - dateWidth / 2,
    y: 147,
    size: dateFontSize,
    font: fontNotoRegular,
    color: darkText,
  })

  // 5. Credential ID Verification strip — Noto Serif Ethiopic Condensed (+1 size -> 8.5pt)
  const verifyText = `Credential ID: ${certificateId}  |  Verify: wolvexistechnologies.cloud/verify-certificate`
  const verifyFontSize = 8.5
  const verifyWidth = fontNotoRegular.widthOfTextAtSize(verifyText, verifyFontSize)
  page.drawText(verifyText, {
    x: (width - verifyWidth) / 2,
    y: 72,
    size: verifyFontSize,
    font: fontNotoRegular,
    color: mutedSlate,
  })

  return await pdfDoc.save()
}
