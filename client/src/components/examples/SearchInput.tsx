import { useState } from "react";
import { SearchInput } from "../SearchInput";

export default function SearchInputExample() {
  const [value, setValue] = useState("");
  
  return (
    <SearchInput
      value={value}
      onChange={setValue}
      placeholder="Search products..."
      className="max-w-md"
    />
  );
}
