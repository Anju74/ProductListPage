import "./styles.css";
import ProductList from "./productList";
import FilterData from "./filter";
import { useEffect, useState } from "react";

export default function App() {
  const [productData, setProductData] = useState([]);
  const [category, setCategory] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    priceRange: 1000,
    rating: "",
  });

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProductData(data))
      .catch((error) => console.log("error", error));
  }, []);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategory(data))
      .catch((error) => console.log("error in category", error));
  }, []);

  const filteredProducts = productData.filter((product) => {
    return (
      (!filters.category || product.category === filters.category) &&
      product.price <= filters.priceRange &&
      (!filters.rating || product.rating.rate >= filters.rating) &&
      product.title.toLowerCase().includes(filters.search.toLowerCase())
    );
  });

  const clearFilters = () => {
    setFilters({
      search: "",
      category: "",
      priceRange: 1000,
      rating: "",
    });
  };

  return (
    <div className="App">
      <h2> Product Listing Page</h2>
      <FilterData
        category={category}
        filters={filters}
        setFilters={setFilters}
        clearFilters={clearFilters}
      />
      <ProductList productData={filteredProducts} />
    </div>
  );
}
