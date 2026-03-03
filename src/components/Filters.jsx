import { useFilter } from "../context/FilterContext";

const Filters = () => {
  const { search, setSearch, setCategory } = useFilter();

  return (
    <div className="flex gap-4 mb-6">
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded w-64"
      />

      <button
        onClick={() => {
          setCategory("");
          setSearch("");
        }}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Reset Category
      </button>
    </div>
  );
};

export default Filters;