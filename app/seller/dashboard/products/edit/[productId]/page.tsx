import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { isValidObjectId } from "mongoose";
import { authOptions } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import Category from "@/models/Category";
import Product from "@/models/Product";
import ProductForm from "@/components/seller/product/ProductForm";
import type { ProductFormData } from "@/components/seller/product/types";
import { Suspense } from "react";

type SimpleCategory = {
  _id: string;
  main: string;
  subs: string[];
};

type PageProps = {
  params: Promise<{ productId: string }>;
};

async function EditProductContent({ params }: PageProps) {
  const session = await getServerSession(authOptions);
  if (!session) return <div>Unauthorized</div>;

  const { productId } = await params;
  if (!isValidObjectId(productId)) notFound();

  await connectToDatabase();

  const [categories, product] = await Promise.all([
    Category.find().sort({ main: 1 }).lean(),
    Product.findOne({ _id: productId, sellerId: session.user.id }).lean(),
  ]);

  if (!product) notFound();

  const simpleCategories: SimpleCategory[] = categories.map((cat) => ({
    _id: cat._id.toString(),
    main: cat.main,
    subs: cat.subs || [],
  }));

  const plain = JSON.parse(JSON.stringify(product));

  const initialData: ProductFormData = {
    name: plain.name ?? "",
    description: plain.description ?? "",
    deliveryInDays:
      plain.deliveryInDays != null ? String(plain.deliveryInDays) : "",
    mainCategory: plain.mainCategory ?? "",
    subCategory: plain.subCategory ?? "",
    options: plain.options ?? [],
    variants: plain.variants ?? [],
    allImages: plain.allImages ?? [],
  };

  return (
    <ProductForm
      categories={simpleCategories}
      productId={productId}
      initialData={initialData}
    />
  );
}

function EditProductSkeleton() {
  return <div className="p-6">Loading product…</div>;
}


export default function EditProductPage({ params }: PageProps) {
  return (
    <Suspense fallback={<EditProductSkeleton />}>
      <EditProductContent params={params} />
    </Suspense>
  );
}
