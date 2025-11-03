import React from "react";
import { CATEGORIES, Category } from "../types";

type Props = {
  category: Category | "Tất cả";
  minPrice?: number | "";
  maxPrice?: number | "";
  onCategoryChange: (c: Category | "Tất cả") => void;
  onMinPriceChange: (n: number | "") => void;
  onMaxPriceChange: (n: number | "") => void;
};

const Filter: React.FC<Props> = ({
  category,
  minPrice,
  maxPrice,
  onCategoryChange,
  onMinPriceChange,
  onMaxPriceChange,
}) => {
  return (
    <div className="grid">
      <div className="grid-4">
        <select
          className="select"
          value={category}
          onChange={(e) =>
            onCategoryChange(e.target.value as Category | "Tất cả")
          }
        >
          <option value="Tất cả">Tất cả danh mục</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div className="grid-4">
        <input
          className="input"
          type="number"
          min={0}
          placeholder="Giá tối thiểu"
          value={minPrice === "" ? "" : String(minPrice)}
          onChange={(e) => {
            const v = e.target.value;
            onMinPriceChange(v === "" ? "" : Math.max(0, Number(v)));
          }}
        />
      </div>
      <div className="grid-4">
        <input
          className="input"
          type="number"
          min={0}
          placeholder="Giá tối đa"
          value={maxPrice === "" ? "" : String(maxPrice)}
          onChange={(e) => {
            const v = e.target.value;
            onMaxPriceChange(v === "" ? "" : Math.max(0, Number(v)));
          }}
        />
      </div>
    </div>
  );
};

export default Filter;
