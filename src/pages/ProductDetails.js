import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/actions";
import Skeleton from "react-loading-skeleton";
import toast from "react-hot-toast";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const controller = new AbortController();
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        if (err.name !== "AbortError") console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5">
        <Skeleton height={400} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h4>Product not found</h4>
      </div>
    );
  }

  const isOutOfStock = product.id % 5 === 0;

  return (
    <div className="container py-5">
      <div className="row g-4">
        <div className="col-md-6 text-center">
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid"
            style={{ maxHeight: "400px", objectFit: "contain" }}
          />
        </div>
        <div className="col-md-6">
          <h6 className="text-muted text-uppercase">{product.category}</h6>
          <h2>{product.title}</h2>
          <p className="text-warning">
            ★ {product.rating?.rate || 0} ({product.rating?.count || 0} reviews)
          </p>
          <h3 className="text-dark mb-3">${product.price}</h3>
          <p>{product.description}</p>

          {/* Variant Selector (mock) */}
          <div className="mb-3">
            <label className="form-label">Select Variant</label>
            <select className="form-select">
              <option>Default</option>
              <option>Option 1</option>
              <option>Option 2</option>
            </select>
          </div>

          <div className="d-flex gap-2">
            <button
              className="btn btn-dark"
              disabled={isOutOfStock}
              onClick={() => {
                if (!isOutOfStock) {
                  toast.success("Added to cart");
                  dispatch(addCart(product));
                }
              }}
            >
              {isOutOfStock ? "Out of Stock" : "Add to Cart"}
            </button>
            <Link to="/cart" className="btn btn-outline-dark">
              Go to Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
