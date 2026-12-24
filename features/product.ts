"use server";
import Product from "@/models/Product";
import axios from "axios";
import { cookies } from "next/headers";
interface IProduct {
  name: string;
  description: string;
  deliveryInDays: string;
  mainCategory: string;
  subCategory: string;
  options: { name: string; values: string[] }[];
  variants: {
    combination: any;
    price: string;
    stock: string;
    images: string[];
  }[];
  allImages: string[];
}
export async function createProductAction(formData: IProduct) {
  const { name, description, deliveryInDays, mainCategory, subCategory, options, variants, allImages } = formData;
  try {
   const cookieStore = await cookies();

    const cookieHeader = cookieStore
      .getAll()
      .map(({ name, value }) => `${name}=${value}`)
      .join("; ");
    const res = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/products/create`,
      {
        name,
        description,
        deliveryInDays,
        category: {
          main: mainCategory,
          sub: subCategory
        },
        options,
        variants,
        allImages
      },
      {
        headers: {
          Cookie: cookieHeader
        }
      }
    );
    
    return res.data;
  } catch (error: any) {
    console.error("Create product error: ", error);
    throw new Error(error.response?.data?.error || "Faild to create product");
  }
}
export async function updateProductAction(id: string, formData: IProduct) {
  await Product.findByIdAndUpdate(id, formData, { new: true });
}
