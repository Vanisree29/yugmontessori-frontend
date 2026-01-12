import { ChevronRight, Search } from "lucide-react";
import { useState } from "react";

const SearchableDropdown = ({
  label,
  name,
  value,
  onChange,
  options = [],
  required,
  error,
  placeholder = "Select option",
  valueKey = "value",
  labelKey = "label",
  secondaryLabelKey = null,
  className = "", // Custom className prop
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredOptions = options.filter((opt) => {
    const mainLabel = opt[labelKey]?.toString().toLowerCase() || "";
    const secondaryLabel = secondaryLabelKey
      ? opt[secondaryLabelKey]?.toString().toLowerCase() || ""
      : "";
    const searchLower = searchTerm.toLowerCase();
    return (
      mainLabel.includes(searchLower) || secondaryLabel.includes(searchLower)
    );
  });

  const selectedOption = options.find((opt) => opt[valueKey] === value);

  const handleSelect = (option) => {
    onChange({ target: { name, value: option[valueKey] } });
    setIsOpen(false);
    setSearchTerm("");
  };

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-rose-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        <div
          onClick={() => setIsOpen(!isOpen)}
          className={`px-3.5 py-2.5 bg-white border rounded-lg text-sm cursor-pointer flex items-center justify-between transition-all ${
            error
              ? "border-rose-300 focus-within:border-rose-400 focus-within:ring-2 focus-within:ring-rose-100"
              : "border-gray-200 hover:border-gray-300 focus-within:border-purple-400 focus-within:ring-2 focus-within:ring-purple-50"
          }`}
        >
          <span className={selectedOption ? "text-gray-900" : "text-gray-400"}>
            {selectedOption ? selectedOption[labelKey] : placeholder}
          </span>
          <ChevronRight
            className={`h-4 w-4 text-gray-400 transition-transform ${
              isOpen ? "rotate-90" : ""
            }`}
          />
        </div>
        {isOpen && (
          <div className="absolute z-10 w-full mt-1.5 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
            <div className="p-2 border-b border-gray-100">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-50"
                />
              </div>
            </div>
            <div className="max-h-60 overflow-y-auto">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((opt) => (
                  <div
                    key={opt[valueKey]}
                    onClick={() => handleSelect(opt)}
                    className="px-3.5 py-2.5 hover:bg-purple-50 cursor-pointer text-sm transition-colors"
                  >
                    <div className="font-medium text-gray-900">
                      {opt[labelKey]}
                    </div>
                    {secondaryLabelKey && opt[secondaryLabelKey] && (
                      <div className="text-xs text-gray-500 mt-0.5">
                        {opt[secondaryLabelKey]}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="px-3.5 py-2.5 text-sm text-gray-500 text-center">
                  No options found
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      {error && <p className="text-xs text-rose-600 mt-1">{error}</p>}
    </div>
  );
};

export default SearchableDropdown;
