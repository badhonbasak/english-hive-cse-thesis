import { FaSearch } from "react-icons/fa";

interface SearchBlogProps {
  handleSearch: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const SearchBlog = ({ handleSearch }: SearchBlogProps) => {
  return (
    <div
      className="py-2 md:px-4 flex items-center gap-2 px-5 w-full md:w-[25%] transition-all duration-300 hover:border-gray-700"
      style={{ borderBottom: "2px solid #999" }}
    >
      <input
        onChange={handleSearch}
        type="text"
        className="flex-1 border-none outline-none bg-transparent text-sm md:text-base placeholder:text-gray-500"
        placeholder="Search by title or author name"
        title="Search by title or author name"
        aria-label="Search blogs"
      />
      <FaSearch className="text-gray-600 flex-shrink-0" aria-hidden="true" />
    </div>
  );
};

export default SearchBlog;
