const express = require('express');
const bookRoutes = require('./routes/bookRoutes.js');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Selamat datang di Toko Buku API');
});

app.use('/books', bookRoutes); 

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});