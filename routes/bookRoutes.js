const express = require('express');
const router = express.Router();

let db_buku = [
  { id: 1, title: "Laskar Pelangi", author: "Andrea Hirata" },
  { id: 2, title: "Bumi Manusia", author: "Pramoedya Ananta Toer" }
];
let nextId = 3; 

const validateBook = (req, res, next) => {
  const { title, author } = req.body;
  
  if (!title || !author) {
    return res.status(400).json({ message: "Title dan author wajib diisi" });
  }

  next();
};

router.get('/', (req, res) => {
  res.status(200).json(db_buku);
});

router.post('/', validateBook, (req, res) => {
  const { title, author } = req.body;
  
  const newBook = {
    id: nextId,
    title: title,
    author: author
  };
  
  nextId++; 
  db_buku.push(newBook);
  
  res.status(201).json(newBook);
});

router.get('/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = db_buku.find(b => b.id === bookId);
  
  if (!book) {
    return res.status(404).json({ message: "Buku tidak ditemukan" });
  }
  
  res.status(200).json(book);
});

router.put('/:id', validateBook, (req, res) => {
  const bookId = parseInt(req.params.id);
  const bookIndex = db_buku.findIndex(b => b.id === bookId);
  
  if (bookIndex === -1) {
    return res.status(404).json({ message: "Buku tidak ditemukan" });
  }
  
  const { title, author } = req.body;
  
  db_buku[bookIndex].title = title;
  db_buku[bookIndex].author = author;
  
  res.status(200).json(db_buku[bookIndex]);
});

router.delete('/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const bookIndex = db_buku.findIndex(b => b.id === bookId);
  
  if (bookIndex === -1) {
    return res.status(404).json({ message: "Buku tidak ditemukan" });
  }
  
  db_buku.splice(bookIndex, 1);
  
  res.status(200).json({ message: "Buku berhasil dihapus" });
});

module.exports = router;