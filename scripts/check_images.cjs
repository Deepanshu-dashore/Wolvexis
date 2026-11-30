const sharp = require('sharp');
const fs = require('fs');

async function checkUploadedImages() {
  const imgs = [
    'media_1796056314139_c574ab08.jpg',
    'media_1796056336861_6af24256.png',
    'media_1796056452197_03822643.png',
    'media_1796056479696_e02e6256.png'
  ];

  for (const img of imgs) {
    const fullPath = 'C:/Users/CVRU/.gemini/antigravity/brain/c52119b4-773e-4bbd-bca6-83b2b9f59658/.user_uploaded/' + img;
    if (fs.existsSync(fullPath)) {
      const meta = await sharp(fullPath).metadata();
      console.log(img, meta.width, 'x', meta.height);
    }
  }
}
checkUploadedImages().catch(console.error);
