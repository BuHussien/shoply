import { addMainCategory, handleAddSub } from "@/app/actions/category";
import { useRouter } from "next/navigation";
import { useState, type Dispatch, type SetStateAction } from "react";
import type { Categories } from "./types";

type Props = {
  categories: Categories[];
  mainCategory: string;
  setMainCategory: Dispatch<SetStateAction<string>>;
  subCategory: string;
  setSubCategory: Dispatch<SetStateAction<string>>;
};

export default function CategorySection({ categories, mainCategory, setMainCategory, subCategory, setSubCategory }: Props) {
  const router = useRouter();
  const [newMain, setNewMain] = useState("");
  const [newSub, setNewSub] = useState("");

  const handleAddMain = async () => {
    if (!newMain.trim()) return alert("Enter main category");
    const form = new FormData();
    form.append("main", newMain);
    await addMainCategory(form);
    setNewMain("");
    router.refresh();
  };

  const AddSubCategory = async () => {
    if (!mainCategory.trim()) return alert("Select main category");
    if (!newSub.trim()) return alert("Enter subcategory");
    const form = new FormData();
    form.append("main", mainCategory);
    form.append("sub", newSub);

    await handleAddSub(mainCategory, newSub);
    setNewSub("");
    router.refresh();
  };

  return (
    <div className="border rounded-md p-4">
      <h3 className="font-semibold mb-3 text-lg">Category Management</h3>

      <div className="flex gap-2 mb-3">
        <input type="text" placeholder="New Main Category" value={newMain} onChange={(e) => setNewMain(e.target.value)} className="border rounded-md px-3 py-2 flex-1"/>
        <button type="button" onClick={handleAddMain} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          Add Main
        </button>
      </div>

      <select
        value={mainCategory}
        onChange={(e) => {
          setMainCategory(e.target.value);
          setSubCategory("");
        }}
        required
        className="border rounded-md px-3 w-full mb-3 py-2"
      >
        <option value="">Select Main Category</option>
        {categories.map((cat) => (
          <option key={cat._id} value={cat.main}>
            {cat.main}
          </option>
        ))}
      </select>

      {mainCategory && (
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            placeholder="New Subcategory"
            value={newSub}
            onChange={(e) => setNewSub(e.target.value)}
            className="border rounded-md px-3 py-2 flex-1"
          />
          <button type="button" onClick={AddSubCategory} className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
            Add Sub
          </button>
        </div>
      )}

      {mainCategory && (
        <select
          value={subCategory}
          onChange={(e) => setSubCategory(e.target.value)}
          required
          className="border rounded-md px-3 py-2 w-full"
        >
          <option value="">Select Subcategory</option>
          {categories.find((c) => c.main === mainCategory)?.subs.map((sub, idx) => (
            <option value={sub} key={idx}>
              {sub}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}