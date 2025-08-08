import React from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const ProductCard = ({ product, onAddToCart }) => {
  const isOutOfStock = product.id % 5 === 0; // Simulated out-of-stock

  return (
    <div className="col-md-4 col-sm-6 col-12 mb-4">
      <div className="card h-100 shadow-sm border-0">
        <img
          src={product.image}
          alt={product.title}
          className="card-img-top p-3"
          height={300}
          style={{ objectFit: "contain" }}
        />
        <div className="card-body d-flex flex-column">
          <h6 className="card-title">{product.title.substring(0, 20)}...</h6>
          <p className="card-text text-muted small mb-2">
            {product.description.substring(0, 60)}...
          </p>
          <h5 className="mb-3">${product.price}</h5>
          <div className="mt-auto">
            <Link
              to={`/product/${product.id}`}
              className="btn btn-outline-dark btn-sm w-100 mb-2"
            >
              View Details
            </Link>
            <button
              className="btn btn-dark btn-sm w-100"
              onClick={() => {
                if (isOutOfStock) return;
                toast.success("Added to cart");
                onAddToCart(product);
              }}
              disabled={isOutOfStock}
            >
              {isOutOfStock ? "Out of Stock" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
