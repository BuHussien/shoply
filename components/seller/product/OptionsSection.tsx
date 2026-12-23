import type { Dispatch, SetStateAction } from "react";
import type { OptionType } from "./types";

type Props = {
  options: OptionType[];
  setOptions: Dispatch<SetStateAction<OptionType[]>>;
};

export default function OptionsSection({ options, setOptions }: Props) {
  const addOption = () => setOptions([...options, { name: "", values: [] }]);

  return (
    <div className="space-y-3">
      <button type="button" onClick={addOption} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
        Add Options (e.g. Color, Size)
      </button>

      {options.map((opt, i) => (
        <div key={i} className="relative space-y-2 border p-3 rounded">
          <button
            type="button"
            onClick={() => setOptions(options.filter((_, idx) => idx !== i))}
            className="absolute top-2 right-2 text-gray-500 hover:text-red-500 font-bold"
          >
            x
          </button>
          <h4 className="font-semibold">Add Option {i + 1}</h4>
          <input
            type="text"
            placeholder="Option Name (e.g. Color, Size)"
            value={opt.name}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            onChange={(e) => {
              const updated = [...options];
              updated[i].name = e.target.value;
              setOptions(updated);
            }}
          />
          <input
            type="text"
            placeholder="Values (comma separated)"
            value={opt.values.join(",")}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            onChange={(e) => {
              const updated = [...options];
              updated[i].values = e.target.value.split(",");
              setOptions(updated);
            }}
          />
        </div>
      ))}
    </div>
  );
}