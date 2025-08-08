import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/actions";
import ProductCard from "./ProductCard";
import ProductSkeleton from "./ProductSkeleton";
import { config } from "dotenv";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  const addProduct = (product) => dispatch(addCart(product));

  useEffect(() => {
    const controller = new AbortController();
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products", {
          signal: controller.signal,
        });
        const data = await res.json();
        setProducts(data);
        setFilter(data);
      } catch (err) {
        if (err.name !== "AbortError") console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
    return () => controller.abort();
  }, []);

  const filterProduct = (category) => {
    if (category === "All") return setFilter(products);
    setFilter(products.filter((item) => item.category === category));
  };

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">Latest Products</h2>
      <div className="d-flex justify-content-center mb-4 flex-wrap gap-2">
        {["All", "men's clothing", "women's clothing", "jewelery", "electronics"].map((cat) => (
          <button
            key={cat}
            className="btn btn-outline-dark btn-sm"
            onClick={() => filterProduct(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="row">
        {loading
          ? <ProductSkeleton count={6} />
          : filter.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={addProduct} />
            ))}
      </div>
    </div>
  );
};

export default Products;


git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/isnonsodanniel/commerce.git
git push -u origin main

git config --global user.email nonsodaniel04@gmail.com
git config --global user.name isnonsodanniel