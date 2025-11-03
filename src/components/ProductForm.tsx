import React, { useMemo, useState } from "react";
import { CATEGORIES, Category, Product, ProductInput } from "../types";

type Props =
  | {
      mode: "create";
      initial?: Partial<ProductInput>;
      onSubmit: (data: ProductInput) => void;
    }
  | { mode: "edit"; initial: Product; onSubmit: (data: Product) => void };

type Errors = Partial<Record<"ten" | "danhMuc" | "gia" | "soLuong", string>>;

const ProductForm: React.FC<Props> = (props) => {
  const isEdit = props.mode === "edit";

  const [ten, setTen] = useState(
    isEdit ? props.initial.ten : props.initial?.ten ?? ""
  );
  const [danhMuc, setDanhMuc] = useState<Category | "">(
    isEdit ? props.initial.danhMuc : props.initial?.danhMuc ?? ""
  );
  const [gia, setGia] = useState<number | "">(
    isEdit ? props.initial.gia : props.initial?.gia ?? ""
  );
  const [soLuong, setSoLuong] = useState<number | "">(
    isEdit ? props.initial.soLuong : props.initial?.soLuong ?? ""
  );
  const [moTa, setMoTa] = useState(
    isEdit ? props.initial.moTa : props.initial?.moTa ?? ""
  );
  const [errors, setErrors] = useState<Errors>({});

  const title = useMemo(
    () => (isEdit ? "Cập nhật sản phẩm" : "Thêm sản phẩm mới"),
    [isEdit]
  );

  const validate = (): boolean => {
    const e: Errors = {};
    if (!ten || ten.trim().length < 3)
      e.ten = "Tên sản phẩm bắt buộc, tối thiểu 3 ký tự.";
    if (!danhMuc) e.danhMuc = "Vui lòng chọn danh mục.";
    if (gia === "" || isNaN(Number(gia)) || Number(gia) <= 0)
      e.gia = "Giá bắt buộc và phải là số dương.";
    if (
      soLuong === "" ||
      !Number.isInteger(Number(soLuong)) ||
      Number(soLuong) <= 0
    )
      e.soLuong = "Số lượng bắt buộc và là số nguyên dương.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (isEdit) {
      const payload: Product = {
        ...(props.initial as Product),
        ten: ten.trim(),
        danhMuc: danhMuc as Category,
        gia: Number(gia),
        soLuong: Number(soLuong),
        moTa: moTa.trim(),
      };
      props.onSubmit(payload);
    } else {
      const payload: ProductInput = {
        ten: ten.trim(),
        danhMuc: danhMuc as Category,
        gia: Number(gia),
        soLuong: Number(soLuong),
        moTa: moTa.trim(),
      };
      props.onSubmit(payload);
    }
  };

  return (
    <div className="card">
      <h2 style={{ marginTop: 0 }}>{title}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label className="label">Tên sản phẩm *</label>
          <input
            className="input"
            value={ten}
            onChange={(e) => setTen(e.target.value)}
          />
          {errors.ten && <div className="error">{errors.ten}</div>}
        </div>

        <div className="grid">
          <div className="grid-6">
            <label className="label">Danh mục *</label>
            <select
              className="select"
              value={danhMuc}
              onChange={(e) => setDanhMuc(e.target.value as Category | "")}
            >
              <option value="">-- Chọn danh mục --</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.danhMuc && <div className="error">{errors.danhMuc}</div>}
          </div>
          <div className="grid-3">
            <label className="label">Giá (VND) *</label>
            <input
              className="input"
              type="number"
              min={1}
              value={gia === "" ? "" : String(gia)}
              onChange={(e) =>
                setGia(e.target.value === "" ? "" : Number(e.target.value))
              }
            />
            {errors.gia && <div className="error">{errors.gia}</div>}
          </div>
          <div className="grid-3">
            <label className="label">Số lượng *</label>
            <input
              className="input"
              type="number"
              min={1}
              value={soLuong === "" ? "" : String(soLuong)}
              onChange={(e) =>
                setSoLuong(e.target.value === "" ? "" : Number(e.target.value))
              }
            />
            {errors.soLuong && <div className="error">{errors.soLuong}</div>}
          </div>
        </div>

        <div className="form-row">
          <label className="label">Mô tả</label>
          <textarea
            className="textarea"
            rows={4}
            value={moTa}
            onChange={(e) => setMoTa(e.target.value)}
          />
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn" type="submit">
            {isEdit ? "Lưu thay đổi" : "Thêm sản phẩm"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
