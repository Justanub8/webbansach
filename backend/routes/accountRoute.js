import express from 'express';
import { Book, Account } from '../models/BookModel.js';

const router = express.Router();
router.post('/', async (request, response) => {
  try {
    if (
      !request.body.username ||
      !request.body.email ||
      !request.body.password||
      !request.body.role
    ) {
      return response.status(400).send({
        message: 'Send all required fields: username, email, password, role',
      });
    }
    const newAccount = {
      username: request.body.username,
      email: request.body.email,
      password: request.body.password,
      role : request.body.role
    };
    const existingUser = await Account.findOne({ username: request.body.username });
    if (existingUser) {
    return response.status(409).send({ message: 'Username already exists' });
    }


    const account = await Account.create(newAccount);

    return response.status(201).send(account);
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

router.get('/', async (request, response) => {
  try {
    const accounts = await Account.find({});

    return response.status(200).json({
      count: accounts.length,
      data: accounts,
    });
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});
router.get('/:id', async (request, response) => {
  try {
    const { id } = request.params;

    const account = await Account.findById(id);

    return response.status(200).json(account);
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

router.put('/:id', async (request, response) => {
  try {
    if (
      !request.body.username ||
      !request.body.email ||
      !request.body.password
    ) {
      return response.status(400).send({
        message: 'Send all required fields: username, email, password',
      });
    }

    const { id } = request.params;

    const result = await Account.findByIdAndUpdate(id, request.body);

    if (!result) {
      return response.status(404).json({ message: 'Account not found' });
    }

    return response.status(200).send({ message: 'Account updated successfully' });
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

router.delete('/:id', async (request, response) => {
  try {
    const { id } = request.params;

    const result = await Account.findByIdAndDelete(id);

    if (!result) {
      return response.status(404).json({ message: 'Account not found' });
    }

    return response.status(200).send({ message: 'Account deleted successfully' });
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({
        message: 'Vui lòng nhập đầy đủ: username, email, password',
      });
    }

    const existingUser = await Account.findOne({ username });
    const existingEmail = await Account.findOne({ email });

    if (existingUser) {
      return res.status(409).json({ message: 'Username đã tồn tại' });
    }

    if (existingEmail) {
      return res.status(409).json({ message: 'Email đã được sử dụng' });
    }


    const newAccount = await Account.create({
      username,
      email,
      password,
      role: 'client', 
    });

    res.status(201).json({
      message: 'Đăng ký thành công',
      account: {
        username: newAccount.username,
        email: newAccount.email,
        role: newAccount.role,
      },
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Lỗi máy chủ' });
  }
});




export default router;
