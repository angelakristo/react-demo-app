function SearchBar({ search, onSearchChange }) {
    return (
        <div>
            <label htmlFor="search">Search users</label>

            <input
                id="search"
                type="search"
                placeholder="Search by name..."
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
            />
        </div>
    );
}

export default SearchBar;