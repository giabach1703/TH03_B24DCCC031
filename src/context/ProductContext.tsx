import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import { Product, ProductInput } from "../types";
import { initialProducts } from "../data/initialProducts";

type State = { products: Product[] };
type Action =
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "UPDATE_PRODUCT"; payload: Product }
  | { type: "DELETE_PRODUCT"; payload: number };

type ProductContextValue = {
  products: Product[];
  addProduct: (data: ProductInput) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
};

const ProductContext = createContext<ProductContextValue | undefined>(
  undefined
);
const STORAGE_KEY = "thuchanh3_products";

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD_PRODUCT":
      return { products: [action.payload, ...state.products] };
    case "UPDATE_PRODUCT":
      return {
        products: state.products.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
    case "DELETE_PRODUCT":
      return {
        products: state.products.filter((p) => p.id !== action.payload),
      };
    default:
      return state;
  }
}

function loadInitial(): State {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { products: JSON.parse(raw) as Product[] };
  } catch {}
  return { products: initialProducts };
}

export const ProductProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(
    reducer,
    undefined as unknown as State,
    loadInitial
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.products));
  }, [state.products]);

  const value: ProductContextValue = useMemo(() => {
    const addProduct = (data: ProductInput) => {
      const nextId = state.products.length
        ? Math.max(...state.products.map((p) => p.id)) + 1
        : 1;
      dispatch({ type: "ADD_PRODUCT", payload: { id: nextId, ...data } });
    };
    const updateProduct = (product: Product) =>
      dispatch({ type: "UPDATE_PRODUCT", payload: product });
    const deleteProduct = (id: number) =>
      dispatch({ type: "DELETE_PRODUCT", payload: id });
    return {
      products: state.products,
      addProduct,
      updateProduct,
      deleteProduct,
    };
  }, [state.products]);

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
};

export const useProducts = () => {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error("useProducts must be used within ProductProvider");
  return ctx;
};
