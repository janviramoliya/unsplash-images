import React from "react";
import { useState } from "react";
import { useSearchTerm } from "../context";

const SearchForm = () => {
  const { searchTerm, setSearchTerm } = useSearchTerm();

  const handleSubmit = (e) => {
    e.preventDefault();
    const searchValue = e.target.elements.search.value;
    if (!searchValue) return;
    setSearchTerm(searchValue);
  };

  return (
    <section>
      <h1 className="title">unsplash images</h1>
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-input search-input"
          placeholder="cat"
          name="search"
          //   onChange={(e) => setValue(e.target.value)}
        />
        <button type="submit" className="btn">
          Search
        </button>
      </form>
    </section>
  );
};

export default SearchForm;
