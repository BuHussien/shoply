import Link from "next/link";
import React from "react";
interface IProps {
  page: number;
  totalPages: number;
}
const ProductListPagination = ({ page, totalPages }: IProps) => {
  return (
    <div className="flex items-center gap-2 mt-4">
      {page > 1 && (
        <Link
          href={`?page=${page - 1}`}
          className="px-3 py-1 border rounded hover:bg-green-100"
        >
          Prev
        </Link>
      )}
      <span>
        {page} / {totalPages}
      </span>
      {page < totalPages && (
        <Link
          href={`?page=${page + 1}`}
          className="px-3 py-1 border rounded hover:bg-green-100"
        >
          Next
        </Link>
      )}
    </div>
  );
};

export default ProductListPagination;
