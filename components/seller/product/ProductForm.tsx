"use client";
import { createProductAction, updateProductAction } from "@/features/product";
import { useRouter } from "next/navigation";
import { useState } from "react";
import CategorySection from "@/components/seller/product/CategorySection";
import ImagesSection from "@/components/seller/product/ImagesSection";
import OptionsSection from "@/components/seller/product/OptionsSection";
import VariantsSection from "@/components/seller/product/VariantsSection";
import type { Categories, OptionType, ProductFormData, VariantType } from "@/components/seller/product/types";

type Props = {
  categories: Categories[];
  productId?: string;            
  initialData?: ProductFormData; 
};

export default function ProductForm({ categories, productId, initialData }: Props) {
  const router = useRouter();
  const isEdit = Boolean(productId);

  const [name, setName] = useState(initialData?.name ?? "");
  const [description, setDescription] = useState(initialData?.description ?? "");
  const [deliveryInDays, setDeliveryInDays] = useState(initialData?.deliveryInDays ?? "");
  const [mainCategory, setMainCategory] = useState(initialData?.mainCategory ?? "");
  const [subCategory, setSubCategory] = useState(initialData?.subCategory ?? "");
  const [options, setOptions] = useState<OptionType[]>(initialData?.options ?? []);
  const [variants, setVariants] = useState<VariantType[]>(initialData?.variants ?? []);
  const [allImages, setAllImages] = useState<string[]>(initialData?.allImages ?? []);

  const handleSubmit = async () => {
    const data: ProductFormData = { name, description, deliveryInDays, mainCategory, subCategory, options, variants, allImages };
    if (productId) await updateProductAction(productId, data);
    else await createProductAction(data);
    router.push("/seller/dashboard/products");
  };

  return (
    <div className="p-5 space-y-4">
      <h2 className="text-2xl">{isEdit ? "Edit Product" : "Create Product"}</h2>
      <input type="text" placeholder="Product Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-gray-300 rounded-md px-3 py-2"/>
      <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border border-gray-300 rounded-md px-3 py-2 h-24"/>
      <input type="number" placeholder="Delivery in days" value={deliveryInDays} onChange={(e) => setDeliveryInDays(e.target.value)} className="w-full border border-gray-300 rounded-md px-3 py-2"/>
      <CategorySection categories={categories} mainCategory={mainCategory} setMainCategory={setMainCategory} subCategory={subCategory} setSubCategory={setSubCategory}/>
      <ImagesSection allImages={allImages} setAllImages={setAllImages} />
      <OptionsSection options={options} setOptions={setOptions} />
      <VariantsSection options={options} variants={variants} setVariants={setVariants} allImages={allImages}/>
      <button type="button" onClick={handleSubmit} className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
        {isEdit ? "Update Product" : "Save Product"}
      </button>
    </div>
  );
}