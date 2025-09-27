import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CreateBook from './pages/CreateBook';
import ShowBook from './pages/ShowBooks';
import EditBook from './pages/EditBook';
import DeleteBook from './pages/DeleteBook';
import CreateAccount from './pages/CreateAccount';
import ShowAccounts from './pages/ShowAccounts';
import EditAccount from  './pages/EditAccount';
import DeleteAccount from './pages/DeleteAccount';  
import ManageAccount from './pages/ManageAccount';
import ManageBooks from './pages/ManageBook';
import CreateCategory from './pages/CreateCategory';
import ShowCategory from './pages/ShowCategorys';
import EditCategory from './pages/EditCategory';
import DeleteCategory from './pages/DeleteCategory';
import ManageCategory from './pages/ManageCategory';
import CreateEmployee from './pages/CreateEmployee';
import ShowEmployee from './pages/ShowEmployee';
import EditEmployee from './pages/EditEmployee';
import DeleteEmployee from './pages/DeleteEmployee';
import ManageEmployee from './pages/ManageEmployee';
import Login from "./pages/Login";
import Homepage from './clientPages/Homepage';
import GioiThieu from './clientPages/GioiThieu';
import SuKien from './clientPages/SuKien';
import TuyenDung from './clientPages/TuyenDung';
import DiemSach from './clientPages/DiemSach';
import TraCuuDonHang from './clientPages/traCuuDonHang';
import LienHe from './clientPages/LienHe';
import CategoryPage from './clientPages/CategoryPage';
import Dummy from './clientPages/Dummy';

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path='/dummy' element={<Dummy />} />
      <Route path="/" element={<CategoryPage />} />
      <Route path="/client/gioi_thieu" element={<GioiThieu />} />
      <Route path="/client/su_kien" element={<SuKien />} />
      <Route path="/client/tuyen_dung" element={<TuyenDung />} />
      <Route path="/client/diem_sach" element={<DiemSach />} />
      <Route path="/client/tra_cuu_don_hang" element={<TraCuuDonHang />} />
      <Route path="/client/lien_he" element={<LienHe />} />
      <Route path="/client/books/category/:categoryCode" element={<CategoryPage />} />
      


      <Route path="/admin" element={<Home />} />

      <Route path="/admin/books" element={<ManageBooks />} />
      <Route path="/admin/books/create" element={<CreateBook />} />
      <Route path="/admin/books/details/:id" element={<ShowBook />} />
      <Route path="/admin/books/edit/:id" element={<EditBook />} />
      <Route path="/admin/books/delete/:id" element={<DeleteBook />} />

      <Route path="/admin/accounts" element={<ManageAccount />} />
      <Route path="/admin/accounts/create" element={<CreateAccount />} />
      <Route path="/admin/accounts/details/:id" element={<ShowAccounts />} />
      <Route path="/admin/accounts/edit/:id" element={<EditAccount />} />
      <Route path="/admin/accounts/delete/:id" element={<DeleteAccount />} />

      <Route path="/admin/categorys" element={<ManageCategory />} />
      <Route path="/admin/categorys/create" element={<CreateCategory />} />
      <Route path="/admin/categorys/details/:id" element={<ShowCategory />} />
      <Route path="/admin/categorys/edit/:id" element={<EditCategory />} />
      <Route path="/admin/categorys/delete/:id" element={<DeleteCategory />} />

      <Route path="/admin/employees" element={<ManageEmployee />} />
      <Route path="/admin/employees/create" element={<CreateEmployee />} />
      <Route path="/admin/employees/details/:id" element={<ShowEmployee />} />
      <Route path="/admin/employees/edit/:id" element={<EditEmployee />} />
      <Route path="/admin/employees/delete/:id" element={<DeleteEmployee />} />

    </Routes>
  );
};

export default App;
