import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";
import Pagination from "../components/Pagination";
import ProductList from "../components/ProductList";
import { useProducts } from "../context/ProductContext";
import { Category, Product } from "../types";

const PAGE_SIZE = 6;

const HomePage: React.FC = () => {
  const { products } = useProducts();

  const [q, setQ] = useState("");
  const [category, setCategory] = useState<Category | "Tất cả">("Tất cả");
  const [minPrice, setMinPrice] = useState<number | "">("");
  const [maxPrice, setMaxPrice] = useState<number | "">("");
  const [page, setPage] = useState(1);

  // reset page when filters change
  const onSearchChange = (v: string) => {
    setQ(v);
    setPage(1);
  };
  const onCategoryChange = (c: Category | "Tất cả") => {
    setCategory(c);
    setPage(1);
  };
  const onMinPriceChange = (n: number | "") => {
    setMinPrice(n);
    setPage(1);
  };
  const onMaxPriceChange = (n: number | "") => {
    setMaxPrice(n);
    setPage(1);
  };

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchName = p.ten.toLowerCase().includes(q.trim().toLowerCase());
      const matchCat = category === "Tất cả" ? true : p.danhMuc === category;
      const priceOkMin = minPrice === "" ? true : p.gia >= Number(minPrice);
      const priceOkMax = maxPrice === "" ? true : p.gia <= Number(maxPrice);
      return matchName && matchCat && priceOkMin && priceOkMax;
    });
  }, [products, q, category, minPrice, maxPrice]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const pageItems: Product[] = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, currentPage]);

  return (
    <div className="container">
      <div className="list-header">
        <div style={{ flex: 1 }}>
          <SearchBar value={q} onChange={onSearchChange} />
        </div>
        <Link to="/add" className="btn">
          + Thêm sản phẩm
        </Link>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <Filter
          category={category}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onCategoryChange={onCategoryChange}
          onMinPriceChange={onMinPriceChange}
          onMaxPriceChange={onMaxPriceChange}
        />
      </div>

      <ProductList products={pageItems} />

      <div style={{ marginTop: 16 }}>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={total}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
};

export default HomePage;
