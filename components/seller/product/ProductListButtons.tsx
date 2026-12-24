"use client";

import { deleteProduct } from "@/features/deleteProduct";
import { useRouter } from "next/navigation";

interface IProps {
  productId: string;
}
const ProductListButtons = ({ productId }: IProps) => {
  const router = useRouter();

  const handleEdit = (productId?: string) => {
    if (!productId) return;
    router.push(`/seller/dashboard/products/edit/${productId}`);
  };
  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (!confirm("Delete this product? This cannot be undone.")) return;
    try {
      await deleteProduct(id);
      router.refresh();
    } catch (err: any) {
      console.error(err);
      alert(err?.response?.data?.message || "Delete failed");
    }
  };
  return (
    <div className="flex flex-col justify-center gap-2 h-full *:h-10">
      <button
        className="px-10 py-1 rounded bg-orange-500 text-white text-md hover:cursor-pointer hover:bg-orange-700 transition-all"
        onClick={() => handleEdit(productId)}
      >
        Edit
      </button>
      <button
        className="px-10 py-1 rounded bg-red-500 text-white text-md hover:cursor-pointer hover:bg-red-700 transition-all"
        onClick={() => handleDelete(productId)}
      >
        Delete
      </button>
    </div>
  );
};

export default ProductListButtons;
