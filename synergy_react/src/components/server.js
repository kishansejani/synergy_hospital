const express = require('express');
const cors = require('cors');
const path = require('path');

const uploadRoute = require('./upload');

const app = express();
app.use(cors());
app.use(express.json());


app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


app.use('/api', uploadRoute);

app.listen(1000, () => console.log('Server running on http://https://synergyhospital.co.in:1000'));
