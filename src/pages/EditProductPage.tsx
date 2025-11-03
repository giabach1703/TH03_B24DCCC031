import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { useProducts } from "../context/ProductContext";
import { Product } from "../types";

const EditProductPage: React.FC = () => {
  const { id } = useParams();
  const { products, updateProduct } = useProducts();
  const navigate = useNavigate();

  const pid = Number(id);
  const product = products.find((p) => p.id === pid);

  const handleSubmit = (data: Product) => {
    updateProduct(data);
    navigate(`/products/${data.id}`);
  };

  if (!product) {
    return (
      <div className="container">
        <div className="card">Không tìm thấy sản phẩm.</div>
        <div style={{ marginTop: 12 }}>
          <Link className="btn ghost" to="/">
            Quay lại
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <header className="header">
        <div className="header-inner">
          <div className="nav">
            <Link className="btn ghost" to="/">
              Trang chủ
            </Link>
            <Link className="btn secondary" to={`/products/${product.id}`}>
              Xem chi tiết
            </Link>
          </div>
        </div>
      </header>

      <div className="container">
        <ProductForm mode="edit" initial={product} onSubmit={handleSubmit} />
      </div>
    </div>
  );
};

export default EditProductPage;
