import express from 'express';
import { Book } from '../models/BookModel.js'; 

import multer from 'multer';
const router = express.Router();
import fs from 'fs';
import path from 'path';

const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename:    (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });
const isPositiveNumber = (value) => Number(value) >= 0;
const isValidYear = (year) => {
  const currentYear = new Date().getFullYear();
  return Number(year) > 0 && Number(year) <= currentYear;
};


router.post('/', upload.single('image'), async (req, res) => {
  try {
    const {
      title, author, publishYear, price,
      soldQuantity, remainingQuantity,
      description, categoryCode
    } = req.body;
    if (
      !title || !author || !publishYear || !price ||
      !soldQuantity || !remainingQuantity || !description || !categoryCode
    ) {
      return res.status(400).json({
        message: 'Tất cả các trường là bắt buộc.',
      });
    }

    if (!isValidYear(publishYear)) {
      return res.status(400).json({ message: 'Năm xuất bản không hợp lệ.' });
    }
    if (!isPositiveNumber(price)) {
      return res.status(400).json({ message: 'Giá phải lớn hơn 0.' });
    }
    if (!isPositiveNumber(soldQuantity)) {
      return res.status(400).json({ message: 'Số lượng đã bán phải lớn hơn 0.' });
    }
    if (!isPositiveNumber(remainingQuantity)) {
      return res.status(400).json({ message: 'Số lượng còn lại phải lớn hơn 0.' });
    }

    const imageURL = req.file
      ? `/uploads/${req.file.filename}`
      : '';

    const newBook = new Book({
      title,
      author,
      publishYear,
      price,
      soldQuantity,
      remainingQuantity,
      description,
      categoryCode,
      imageURL
    });

    await newBook.save();
    res.status(201).json({ message: 'Book created', data: newBook });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating book', error: err });
  }
});

router.get('/', async (request, response) => {
  try {
    const books = await Book.find({});

    return response.status(200).json({
      count: books.length,
      data: books,
    });
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

router.get('/:id', async (request, response) => {
  try {
    const { id } = request.params;

    const book = await Book.findById(id);

    if (!book) {
      return response.status(404).json({ message: 'Book not found' });
    }

    return response.status(200).json(book);
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

router.put(
  '/:id',
  upload.single('image'),
  async (req, res) => {
    try {
      const {
        title,
        author,
        publishYear,
        price,
        soldQuantity,
        remainingQuantity,
        description,
        categoryCode
      } = req.body;
      if (
        !title ||
        !author ||
        !publishYear ||
        !price ||
        !soldQuantity ||
        !remainingQuantity ||
        !description ||
        !categoryCode
      ) {
        return res.status(400).json({
          message:
            'Các trường title, author, publishYear, price, soldQuantity, remainingQuantity, description, categoryCode là bắt buộc'
        });
      }
      if (!isValidYear(publishYear)) {
      return res.status(400).json({ message: 'Năm xuất bản không hợp lệ.' });
      }
      if (!isPositiveNumber(price)) {
        return res.status(400).json({ message: 'Giá phải lớn hơn 0.' });
      }
      if (!isPositiveNumber(soldQuantity)) {
        return res.status(400).json({ message: 'Số lượng đã bán phải lớn hơn 0.' });
      }
      if (!isPositiveNumber(remainingQuantity)) {
        return res.status(400).json({ message: 'Số lượng còn lại phải lớn hơn 0.' });
      }
      const updateData = {
        title,
        author,
        publishYear,
        price,
        soldQuantity,
        remainingQuantity,
        description,
        categoryCode
      };
      if (req.file) {
          if (book.imageURL) {
            const oldPath = path.join(process.cwd(), book.imageURL);
            fs.unlink(oldPath, (err) => console.log('Error deleting old image:', err));
          }
          updateData.imageURL = `/uploads/${req.file.filename}`;
      }

      const updated = await Book.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true }
      );
      if (!updated) {
        return res.status(404).json({ message: 'Book not found' });
      }

      return res.status(200).json({
        message: 'Book updated successfully',
        data: updated
      });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: err.message });
    }
  }
);
router.delete('/:id', async (request, response) => {
  try {
    const { id } = request.params;

    const result = await Book.findByIdAndDelete(id);

    if (!result) {
      return response.status(404).json({ message: 'Book not found' });
    }

    return response.status(200).send({ message: 'Book deleted successfully' });
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

router.get('/by-category/:categoryCode', async (req, res) => {
  try {
    const { categoryCode } = req.params;
    const books = await Book.find({ categoryCode });
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
