import Image from "next/image";
import type { Dispatch, SetStateAction } from "react";
import type { OptionType, VariantType } from "./types";

type Props = {
  options: OptionType[];
  variants: VariantType[];
  setVariants: Dispatch<SetStateAction<VariantType[]>>;
  allImages: string[];
};

export default function VariantsSection({ options, variants, setVariants, allImages }: Props) {
  const addVariant = () =>
    setVariants([...variants, { combination: {}, price: "", stock: "", images: [] }]);

  const handleVariantImageSelect = (vi: number, imageUrl: string) => {
    const updated = [...variants];
    updated[vi].images = [imageUrl];
    setVariants(updated);
  };

  return (
    <div className="space-y-3">
      <button type="button" onClick={addVariant} className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
        Add Variant
      </button>

      {variants.map((variant, i) => (
        <div key={i} className="relative border p-3 rounded space-y-3">
          <button
            type="button"
            onClick={() => setVariants(variants.filter((_, idx) => idx !== i))}
            className="absolute top-2 right-2 text-gray-500 hover:text-red-500 font-bold"
          >
            x
          </button>
          <h4 className="font-semibold">Variant {i + 1}</h4>

          {options.map((opt, oi) => (
            <div key={oi}>
              <label className="block text-sm font-medium mb-1">{opt.name}</label>
              <select
                className="w-full border border-gray-300 rounded-md px-2 py-2"
                value={variant.combination[opt.name] || ""}
                onChange={(e) => {
                  const updated = [...variants];
                  updated[i].combination[opt.name] = e.target.value;
                  setVariants(updated);
                }}
              >
                <option value="">Select {opt.name}</option>
                {opt.values.map((val, idx) => (
                  <option key={idx} value={val}>
                    {val}
                  </option>
                ))}
              </select>
            </div>
          ))}

          <input
            type="text"
            placeholder="Price"
            value={variant.price}
            onChange={(e) => {
              const updated = [...variants];
              updated[i].price = e.target.value;
              setVariants(updated);
            }}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />
          <input
            type="text"
            placeholder="Stock"
            value={variant.stock}
            onChange={(e) => {
              const updated = [...variants];
              updated[i].stock = e.target.value;
              setVariants(updated);
            }}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />

          <label className="block text-sm font-medium mb-1">Select Image</label>
          <div className="flex gap-2 flex-wrap">
            {allImages.map((img, idx) => (
              <div
                key={idx}
                onClick={() => handleVariantImageSelect(i, img)}
                className={`relative w-20 h-20 border-3 rounded-lg overflow-hidden cursor-pointer ${
                  variant.images.includes(img) ? "border-blue-500" : "border-gray-300"
                }`}
              >
                <Image src={img} alt="thumbnail" width={60} height={60} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}