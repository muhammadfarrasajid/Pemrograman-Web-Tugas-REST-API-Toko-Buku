const express = require('express');
const router = express.Router();

let db_buku = [
  { id: 1, title: "Laskar Pelangi", author: "Andrea Hirata" },
  { id: 2, title: "Bumi Manusia", author: "Pramoedya Ananta Toer" }
];

router.get('/', (req, res) => {
  res.status(200).json(db_buku);
});

router.post('/', (req, res) => {
  const { title, author } = req.body;
  
  const newBook = {
    id: db_buku.length + 1,
    title: title,
    author: author
  };
  
  db_buku.push(newBook);
  
  res.status(201).json(newBook);
});

module.exports = router;