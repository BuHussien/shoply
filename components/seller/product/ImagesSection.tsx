import Image from "next/image";
import type { Dispatch, SetStateAction } from "react";
import { uploadImage } from "@/features/uploads";

type Props = {
  allImages: string[];
  setAllImages: Dispatch<SetStateAction<string[]>>;
};

export default function ImagesSection({ allImages, setAllImages }: Props) {
  const handleUploadImages = async (files: File[]) => {
    const uploaded: string[] = [];
    for (const file of files) {
      const imageUrl = await uploadImage(file);
      uploaded.push(imageUrl);
    }
    setAllImages((prev) => [...prev, ...uploaded]);
  };

  return (
    <div>
      <label className="block font-semibold mb-2">Product Image</label>
      <div className="flex gap-3 flex-wrap">
        <label className="w-24 h-24 border-2 border-dashed border-gray-400 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-50 relative">
          <span className="text-3xl text-gray-500">+</span>
          <input
            type="file"
            multiple
            accept="image/*"
            className="absolute inset-0 opacity-0 cursor-pointer"
            onChange={(e) => handleUploadImages(Array.from(e.target.files || []))}
          />
        </label>

        {allImages.map((img, idx) => (
          <div key={idx} className="relative w-24 h-24">
            <Image src={img} width={100} height={100} alt="" className="w-full h-full object-cover rounded-lg border" />
            <button
              type="button"
              onClick={() => setAllImages(allImages.filter((_, i) => i !== idx))}
              className="absolute top-1 right-1 bg-black bg-opacity-60 text-white text-xs w-5 h-5 rounded-full"
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}