
export default function DiplomasFilters() {
  return (
    <section className="bg-white relative z-2">
      <div className="flex items-center justify-between bg-blue-600 px-3 py-2 text-[11px] text-white">
        <span>☰ Search &amp; Filters</span>
        <span>⌅ Hide</span>
      </div>

      <div className="px-3 py-3">
        <div className="flex items-center justify-between border border-gray-200 px-3 py-2.5 text-gray-400">
          <span>Search by title</span>
          <span>🔍</span>
        </div>

        <div className="mt-3 flex w-[160px] items-center justify-between border border-gray-200 px-3 py-2.5 text-gray-400">
          <span>Immutability</span>
          <span>⇅</span>
        </div>
      </div>

      <div className="flex justify-end gap-3 bg-gray-50 px-3 py-3 text-[11px]">
        <button className="px-4 py-2">Clear</button>
        <button className="bg-gray-200 px-5 py-2">Apply</button>
      </div>
    </section>
  );
}
