import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import AddProductPage from './pages/AddProductPage';
import EditProductPage from './pages/EditProductPage';

const App: React.FC = () => {
  return (
    <div>
      <header className="header">
        <div className="header-inner">
          <Link to="/" style={{ fontWeight: 800, fontSize: 18 }}>Quản lý Sản phẩm</Link>
          <nav className="nav">
            <Link className="btn ghost" to="/">Trang chủ</Link>
            <Link className="btn" to="/add">+ Thêm sản phẩm</Link>
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/add" element={<AddProductPage />} />
        <Route path="/edit/:id" element={<EditProductPage />} />
      </Routes>
    </div>
  );
};

export default App;
