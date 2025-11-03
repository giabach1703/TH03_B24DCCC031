import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import { formatCurrencyVND } from "../utils/format";

const ProductDetailPage: React.FC = () => {
  const { id } = useParams();
  const { products, deleteProduct } = useProducts();
  const navigate = useNavigate();

  const pid = Number(id);
  const product = products.find((p) => p.id === pid);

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

  const handleDelete = () => {
    if (window.confirm(`Xóa "${product.ten}"?`)) {
      deleteProduct(product.id);
      navigate("/");
    }
  };

  return (
    <div>
      <header className="header">
        <div className="header-inner">
          <div className="nav">
            <Link className="btn ghost" to="/">
              Trang chủ
            </Link>
            <Link className="btn secondary" to={`/edit/${product.id}`}>
              Chỉnh sửa
            </Link>
            <button className="btn danger" onClick={handleDelete}>
              Xóa
            </button>
          </div>
        </div>
      </header>

      <div className="container">
        <div className="card">
          <h2 style={{ marginTop: 0 }}>{product.ten}</h2>
          <div className="meta" style={{ marginBottom: 8 }}>
            Danh mục: {product.danhMuc}
          </div>
          <div className="meta" style={{ marginBottom: 8 }}>
            Giá: {formatCurrencyVND(product.gia)}
          </div>
          <div className="meta" style={{ marginBottom: 8 }}>
            Số lượng: {product.soLuong}
          </div>
          <p style={{ marginTop: 12 }}>{product.moTa || "Không có mô tả."}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
