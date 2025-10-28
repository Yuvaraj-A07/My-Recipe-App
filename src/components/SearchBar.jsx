import React, { useState } from "react";

export default function SearchBar({ placeholder = "Enter ingredient...", onSearch, onClear }) {
  const [value, setValue] = useState("");

  function submit(e) {
    e.preventDefault();
    if (value.trim()) onSearch(value.trim());
  }

  return (
    <form onSubmit={submit} className="w-full max-w-3xl">
      <div className="flex items-center gap-3">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="flex-1 p-4 rounded-lg shadow-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-300"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700"
        >
          Search
        </button>
        <button
          type="button"
          onClick={() => { setValue(""); onClear && onClear(); }}
          className="px-3 py-2 bg-white border rounded-lg text-slate-600"
        >
          Clear
        </button>
      </div>
    </form>
  );
}
