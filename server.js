const express = require('express');
const bookRoutes = require('./routes/bookRoutes.js');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/images', express.static('images'));

const logger = (req, res, next) => {
  const timestamp = Math.floor(Date.now() / 1000); 
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
};

app.use(logger);

app.get('/', (req, res) => {
  res.send('Selamat datang di Toko Buku API');
});

app.use('/books', bookRoutes); 

app.use((err, req, res, next) => {
  console.error(err.stack); 
  res.status(500).json({ 
    message: "Terjadi kesalahan internal pada server" 
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:3000`);
});