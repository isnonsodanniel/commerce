import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const ProductSkeleton = ({ count = 6 }) => {
  return Array(count)
    .fill(0)
    .map((_, idx) => (
      <div key={idx} className="col-md-4 col-sm-6 col-12 mb-4">
        <Skeleton height={400} />
      </div>
    ));
};

export default ProductSkeleton;
