import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";

const searchResults = [
  {
    id: 1,
    title: "React Router Basics",
    type: "course",
    description: "Learn the fundamentals of React Router",
  },
  {
    id: 2,
    title: "Setting up React Router",
    type: "lesson",
    description: "Install and configure React Router",
  },
  {
    id: 3,
    title: "Advanced Routing Patterns",
    type: "course",
    description: "Master complex routing scenarios",
  },
  {
    id: 4,
    title: "useParams Hook",
    type: "lesson",
    description: "Extract URL parameters in components",
  },
  {
    id: 5,
    title: "Route Protection",
    type: "lesson",
    description: "Implement authentication guards",
  },
];

function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [type, setType] = useState(searchParams.get("type") || "all");
  const [results, setResults] = useState(searchResults);

  // Update URL when search parameters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (type !== "all") params.set("type", type);
    setSearchParams(params);
  }, [query, type, setSearchParams]);

  // Filter results based on search parameters
  useEffect(() => {
    let filtered = searchResults;

    if (query) {
      filtered = filtered.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (type !== "all") {
      filtered = filtered.filter((item) => item.type === type);
    }

    setResults(filtered);
  }, [query, type]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search is handled by useEffect
  };

  const clearSearch = () => {
    setQuery("");
    setType("all");
  };

  return (
    <div className="page">
      <h1>Search</h1>
      <p>This demonstrates query parameter handling with useSearchParams.</p>

      <form onSubmit={handleSearch} className="search-form">
        <div className="search-inputs">
          <input
            type="text"
            placeholder="Search courses and lessons..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="search-filter"
          >
            <option value="all">All Types</option>
            <option value="course">Courses</option>
            <option value="lesson">Lessons</option>
          </select>
          <button type="submit" className="button">
            Search
          </button>
          <button
            type="button"
            onClick={clearSearch}
            className="button secondary"
          >
            Clear
          </button>
        </div>
      </form>

      <div className="search-info">
        <p>
          <strong>Current Query:</strong> {query || "None"} |
          <strong> Type Filter:</strong> {type}
        </p>
        <p>
          <strong>URL:</strong> {window.location.pathname}
          {window.location.search}
        </p>
      </div>

      <div className="search-results">
        <h2>Search Results ({results.length})</h2>
        {results.length > 0 ? (
          <div className="results-list">
            {results.map((result) => (
              <div key={result.id} className="result-item">
                <h3>{result.title}</h3>
                <p className="result-type">{result.type}</p>
                <p>{result.description}</p>
                <Link
                  to={
                    result.type === "course"
                      ? `/course/${result.id}`
                      : `/course/1/lesson/${result.id}`
                  }
                  className="button small"
                >
                  View {result.type}
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <p>No results found. Try adjusting your search terms.</p>
        )}
      </div>

      <div className="router-info">
        <h3>Router Concepts Demonstrated:</h3>
        <ul>
          <li>Query parameters with useSearchParams hook</li>
          <li>URL synchronization with search state</li>
          <li>Dynamic URL updates without page reload</li>
          <li>Reading and writing query parameters</li>
        </ul>
      </div>
    </div>
  );
}

export default Search;
