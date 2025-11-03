import React from "react";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

const SearchBar: React.FC<Props> = ({ value, onChange }) => {
  return (
    <input
      className="input"
      placeholder="Tìm theo tên sản phẩm..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};

export default SearchBar;
