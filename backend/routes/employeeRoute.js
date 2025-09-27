import express from 'express';

import { Employee } from '../models/BookModel.js';


const router = express.Router();
router.post('/', async (req, res) => {
  try {
    const { fullName, age, position, email, phoneNumber } = req.body;

    if (!fullName || !age || !position || !email || !phoneNumber) {
      return res.status(400).json({
        message: 'Vui lòng nhập đầy đủ các trường: fullName, age, position, email, phoneNumber',
      });
    }
    if (isNaN(age) || age <= 0 || age > 120) {
      return res.status(400).json({ message: 'Tuổi không hợp lệ. Tuổi phải là số lớn hơn 0 và nhỏ hơn 120.' });
    }
    const existingEmail = await Employee.findOne({ email });
    if (existingEmail) {
      return res.status(409).json({ message: 'Email đã được sử dụng' });
    }

    const newEmployee = await Employee.create({
      fullName,
      age,
      position,
      email,
      phoneNumber
    });

    res.status(201).json(newEmployee);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Lỗi máy chủ' });
  }
});

router.get('/', async (req, res) => {
  try {
    const employees = await Employee.find({});
    res.status(200).json({
      count: employees.length,
      data: employees,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Lỗi máy chủ' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findById(id);

    if (!employee) {
      return res.status(404).json({ message: 'Không tìm thấy nhân viên' });
    }

    res.status(200).json(employee);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Lỗi máy chủ' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { fullName, age, position, email, phoneNumber } = req.body;

    if (!fullName || !age || !position || !email || !phoneNumber) {
      return res.status(400).json({
        message: 'Vui lòng nhập đầy đủ các trường: fullName, age, position, email, phoneNumber',
      });
    }
    const existingEmail = await Employee.findOne({ email });
    if (existingEmail) {
      return res.status(409).json({ message: 'Email đã được sử dụng' });
    }
    if (isNaN(age) || age <= 0 || age > 120) {
      return res.status(400).json({ message: 'Tuổi không hợp lệ. Tuổi phải là số lớn hơn 0 và nhỏ hơn 120.' });
    }
    const updatedEmployee = await Employee.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedEmployee) {
      return res.status(404).json({ message: 'Không tìm thấy nhân viên' });
    }

    res.status(200).json({ message: 'Cập nhật thành công', employee: updatedEmployee });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Lỗi máy chủ' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const deletedEmployee = await Employee.findByIdAndDelete(id);

    if (!deletedEmployee) {
      return res.status(404).json({ message: 'Không tìm thấy nhân viên' });
    }

    res.status(200).json({ message: 'Xóa nhân viên thành công' });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Lỗi máy chủ' });
  }
});

export default router;
