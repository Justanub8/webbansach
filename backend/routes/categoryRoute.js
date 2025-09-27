import express from 'express';
import multer from 'multer';
import path from 'path';
import { Category, Book } from '../models/BookModel.js';

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(process.cwd(), 'uploads/'));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = `category-${Date.now()}${ext}`;
    cb(null, name);
  },
});
const upload = multer({ storage });
router.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));



router.post(
  '/',
  upload.single('cateURL'),
  async (req, res) => {
    try {
      const { cateName, cateDescript } = req.body;
      if (!cateName || !cateDescript || !req.file) {
        return res.status(400).json({
          message: 'Thiếu trường: Name, Description và Image',
        });
      }
      const newCategory = {
        cateName,
        cateDescript,
        cateURL: `/uploads/${req.file.filename}`
      };
      const category = await Category.create(newCategory);
      return res.status(201).json(category);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: err.message });
    }
  }
);


router.get('/', async (req, res) => {
  try {
    const categories = await Category.find({});
    return res.status(200).json({
      count: categories.length,
      data: categories,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).send({ message: 'Category not found' });
    }
    return res.status(200).json(category);
  } catch (error) {
    console.error(error);
    return res.status(500).send({ message: error.message });
  }
});

router.put(
  '/:id',
  upload.single('cateURL'),
  async (req, res) => {
    try {
      const { cateName, cateDescript } = req.body;
      if (!cateName || !cateDescript) {
        return res.status(400).json({
          message: 'Thiếu trường: cateName và cateDescript',
        });
      }
      const updateData = { cateName, cateDescript };
      if (req.file) {
          if (updated && updated.cateURL) {
            const oldPath = path.join(process.cwd(), updated.cateURL);
            fs.unlink(oldPath, (err) => console.log('Error deleting old image:', err));
          }
        updateData.cateURL = `/uploads/${req.file.filename}`;
      }
      const updated = await Category.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true }
      );
      if (!updated) {
        return res.status(404).json({ message: 'Category không tồn tại' });
      }
      return res.status(200).json(updated);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: err.message });
    }
  }
);
router.delete('/:id', async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    const bookResult = await Book.deleteMany({ categoryCode: req.params.id });
    await Category.findByIdAndDelete(req.params.id);
    return res.status(200).json({
      message: 'Category and related books deleted successfully',
      booksDeleted: bookResult.deletedCount
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
});



export default router;
