const FilterData = ({ category, filters, setFilters, clearFilters }) => {
  return (
    <div className="productFilters">
      <input
        type="text"
        placeholder="Search Product"
        value={filters.search}
        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
      />

      <select
        value={filters.category}
        onChange={(e) => setFilters({ ...filters, category: e.target.value })}
      >
        <option value="">Select Category</option>
        {category.map((categories) => {
          return (
            <option key={categories} value={categories}>
              {categories}
            </option>
          );
        })}
      </select>

      <input
        type="range"
        min="0"
        max="1000"
        value={filters.priceRange}
        onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
      />
      <span>{filters.priceRange}</span>

      <input
        type="number"
        min="1"
        max="5"
        value={filters.rating}
        onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
      />

      <button onClick={clearFilters}>Reset</button>
    </div>
  );
};

export default FilterData;
