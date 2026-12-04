const express = require('express');
const router = express.Router();
const { upload } = require('./multer');
const { processImage } = require('./processImage');
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../../mygrowth/mygrowth/data.json');


router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

   
    const imagePath = await processImage(req.file, 'uploads', 'image');

   
    let data = [];
    if (fs.existsSync(dataPath)) {
      data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
    }
    const newImage = {
      id: Date.now(),
      name: req.body.name || req.file.originalname,
      photo: imagePath,
      status: '1',
      publish: '1'
    };
    data.push(newImage);
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

    res.json({ message: 'Image uploaded successfully', path: imagePath, image: newImage });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});


router.get('/images', (req, res) => {
  if (!fs.existsSync(dataPath)) return res.json([]);
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
  res.json(data);
});


router.put('/images/:id', (req, res) => {
  if (!fs.existsSync(dataPath)) return res.status(404).json({ message: 'Data not found' });
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
  const index = data.findIndex(i => i.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Image not found' });

  data[index] = { ...data[index], ...req.body };
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
  res.json({ message: 'Updated successfully', image: data[index] });
});


router.delete('/images/:id', (req, res) => {
  if (!fs.existsSync(dataPath)) return res.status(404).json({ message: 'Data not found' });
  let data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
  data = data.filter(i => i.id != req.params.id);
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
  res.json({ message: 'Deleted successfully' });
});

module.exports = router;
