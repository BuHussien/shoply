import { connectToDatabase } from "@/lib/db";
import { connection } from "next/server";
import Category from "@/models/Category";
import ProductForm from "@/components/seller/product/ProductForm";
import { Suspense } from "react";


type SimpleCategory = {
  _id: string;
  main: string;
  subs: string[];
};

async function CreateProductContent() {
  await connection();
  await connectToDatabase();
  const categories = await Category.find().sort({ main: 1 }).lean();
  const simpleCategories: SimpleCategory[] = categories.map((cat) => ({
    _id: cat._id.toString(),
    main: cat.main,
    subs: cat.subs || [],
  }));

  return <ProductForm categories={simpleCategories} />;
}
export default function CreateProductPage() {
  return (
    <Suspense fallback={<p className="p-5">Loading…</p>}>
      <CreateProductContent />
    </Suspense>
  );
}