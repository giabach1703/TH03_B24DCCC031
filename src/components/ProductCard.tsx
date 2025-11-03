import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Product } from "../types";
import { formatCurrencyVND } from "../utils/format";
import { useProducts } from "../context/ProductContext";

type Props = { product: Product };

const ProductCard: React.FC<Props> = ({ product }) => {
  const { deleteProduct } = useProducts();
  const navigate = useNavigate();

  const onDelete = () => {
    if (window.confirm(`Xóa "${product.ten}"?`)) {
      deleteProduct(product.id);
    }
  };

  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
        <h3 style={{ margin: 0 }}>{product.ten}</h3>
        <span className="meta">{product.danhMuc}</span>
      </div>
      <div className="meta" style={{ margin: "8px 0" }}>
        {formatCurrencyVND(product.gia)} • SL: {product.soLuong}
      </div>
      <p style={{ marginTop: 8, minHeight: 44 }}>{product.moTa}</p>
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <Link to={`/products/${product.id}`} className="btn ghost">
          Xem chi tiết
        </Link>
        <button
          className="btn secondary"
          onClick={() => navigate(`/edit/${product.id}`)}
        >
          Chỉnh sửa
        </button>
        <button className="btn danger" onClick={onDelete}>
          Xóa
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
