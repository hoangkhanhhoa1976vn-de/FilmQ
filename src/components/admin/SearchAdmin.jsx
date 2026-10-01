import { FaSearch } from "react-icons/fa";

function SearchAdmin({handleClickOpen, titleName = "List Movies", buttonName = "ADD MOVIE"}) {
  return (
    <div className="bg-[#0b101e] p-6 w-full">
      <div className="flex justify-between items-center pb-4">
        <h2 className="text-white text-xl font-bold tracking-wide">
          {titleName}
        </h2>

        <div className="relative w-full max-w-md mx-4">
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
            <FaSearch className="text-gray-300 text-lg" />
          </div>
          <input
            type="text"
            className="block w-full py-3 pl-11 pr-4 text-sm text-white bg-[#64748b]/40 border border-transparent rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-300 outline-none transition-all"
            placeholder="Enter keyWords..."
          />
        </div>

        <div className="flex gap-4 shrink-0">
          <button onClick={handleClickOpen} className="px-6 py-2.5 text-sm font-medium text-white bg-gradient-to-b from-[#1e3b8a] to-[#0f172a] border border-[#2563eb] rounded-3xl hover:brightness-110 transition-all uppercase tracking-wide shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
            {buttonName}
          </button>
        </div>
      </div>
    </div>
  );
}

export default SearchAdmin;
