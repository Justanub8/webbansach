import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Account } from '../models/BookModel.js';  
export const login = async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await Account.findOne({ username: username.toLowerCase() });
    if (!user) {
      return res.status(400).json({ message: 'Người dùng không tồn tại' });
    }
    const isMatch = password === user.password;
    if (!isMatch) {
      return res.status(400).json({ message: 'Mật khẩu không chính xác' });
    }
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );
    res.cookie('token', token, {
      httpOnly: true,           
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 1000    
    });
    res.status(200).json({
      message: 'Đăng nhập thành công',
      role: user.role,
      username: user.username,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi máy chủ' });
  }
};


export const logout = async (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict'
  });
  res.status(200).json({ message: 'Đăng xuất thành công' });
};


export const getMe = async (req, res) => {
  try {
    const user = await Account.findById(req.user.userId).select('username');
    if (!user) {
      return res.status(404).json({ message: 'User không tồn tại' });
    }
    return res.status(200).json({ username: user.username });
  } catch (error) {
    console.error('Lỗi GET /api/auth/me:', error);
    return res.status(500).json({ message: 'Lỗi máy chủ' });
  }
};


export function authMiddleware(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: 'Chưa đăng nhập' });
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;  
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token không hợp lệ' });
  }
}
