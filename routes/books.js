 const express = require("express");
const Book = require("../models/books");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "  no books available" });
  }
});

router.post("/", async (req, res) => {
  try {
    const book = new Book({
      title: req.body.title,
      author: req.body.author
    });

    const savedBook = await book.save();

    res.status(201).json(savedBook);
  } catch (error) {
    res.status(500).json({
      message: "Failed to add book"
    });
  }
});
router.put("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(book);

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Failed"
    });
  }
});
 router.delete("/:id", async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
console.log(req.params.id,"req.params.id");

    res.json({
      message: "Book deleted successfully"
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to delete book"
    });
  }
});


router.put("/:id/borrow", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    book.borrowed = !book.borrowed;

    await book.save();

    res.json(book);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;