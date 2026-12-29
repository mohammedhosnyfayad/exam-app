type DiplomasFiltersProps = {
  setisImmutability: React.Dispatch<
    React.SetStateAction<boolean | undefined>
  >;
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
};

export default function DiplomasFilters({
  setisImmutability,
  setSearch,
  search,
}: DiplomasFiltersProps) {
  return (
    <section className="relative z-2 bg-white">
      <div className="flex items-center justify-between bg-blue-600 px-3 py-2 text-[11px] text-white">
        <span>☰ Search &amp; Filters</span>
        <span>⌅ Hide</span>
      </div>

      <div className="px-3 py-3">
        <input
          type="text"
          placeholder="Search by title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-200 px-3 py-2.5 text-gray-400 outline-none"
        />
      </div>

      <div className="mt-3 flex w-[160px] items-center justify-between border border-gray-200 px-3 py-2.5 text-gray-400">
        <span>Immutability</span>

        <span
          onClick={() => {
            setisImmutability((prev) => !prev);
          }}
          className="cursor-pointer"
        >
          ⇅
        </span>
      </div>

      <div className="flex justify-end gap-3 bg-gray-50 px-3 py-3 text-[11px]">
        <button
          onClick={() => {
            setSearch("");
            setisImmutability(undefined);
          }}
          className="px-4 py-2"
        >
          Clear
        </button>

        <button className="bg-gray-200 px-5 py-2">
          Apply
        </button>
      </div>
    </section>
  );
}