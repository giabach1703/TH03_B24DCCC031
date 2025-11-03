import React from "react";
import { Link, useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { useProducts } from "../context/ProductContext";
import { ProductInput } from "../types";

const AddProductPage: React.FC = () => {
  const { addProduct } = useProducts();
  const navigate = useNavigate();

  const handleSubmit = (data: ProductInput) => {
    addProduct(data);
    navigate("/");
  };

  return (
    <div>
      <header className="header">
        <div className="header-inner">
          <div className="nav">
            <Link className="btn ghost" to="/">
              Trang chủ
            </Link>
          </div>
        </div>
      </header>

      <div className="container">
        <ProductForm mode="create" onSubmit={handleSubmit} />
      </div>
    </div>
  );
};

export default AddProductPage;
