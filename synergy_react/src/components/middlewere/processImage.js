const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const processImage = async (file, folderName, imageName) => {
  try {
    if (!file) return null;

    const uploadDir = path.join(__dirname, '../../mygrowth/mygrowth', folderName);
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

    const filename = `${imageName}-${Date.now()}-${file.originalname}`;
    const outputPath = path.join(uploadDir, filename);

    await sharp(file.buffer).toFile(outputPath);

    return `/${folderName}/${filename}`; 
  } catch (error) {
    console.error('Error processing image:', error);
    throw error;
  }
};

module.exports = { processImage };
