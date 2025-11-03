import React from "react";
import { Product } from "../types";
import ProductCard from "./ProductCard";

type Props = { products: Product[] };

const ProductList: React.FC<Props> = ({ products }) => {
  if (!products.length) {
    return <div className="card">Không có sản phẩm phù hợp.</div>;
  }
  return (
    <div className="grid">
      {products.map((p) => (
        <div key={p.id} className="grid-4">
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  );
};

export default ProductList;
