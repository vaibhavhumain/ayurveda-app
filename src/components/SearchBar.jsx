import { FaSearch } from "react-icons/fa";

const SearchBar = () => {
  return (
    <div className="mt-8">
      <div className="bg-white rounded-2xl shadow-sm px-5 py-4 flex items-center gap-4 border border-gray-100">

        <FaSearch className="text-gray-400 text-lg" />

        <input
          type="text"
          placeholder="Search doctors, medicines, yoga, diets..."
          className="w-full outline-none text-gray-700 placeholder:text-gray-400"
        />

      </div>
    </div>
  );
};

export default SearchBar;