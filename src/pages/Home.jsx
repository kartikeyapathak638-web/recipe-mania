import React, { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";
import Loader from "../components/Loader";
import axios from "axios";

const button = "brutal press px-6 py-3 font-bold uppercase";

function Home() {
  const [recipes, setRecipes] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrMsg] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  async function fetchRecipes(skipCount, query) {
    setErrMsg("");
    try {
      let url = `https://dummyjson.com/recipes?limit=6&skip=${skipCount}`;
      if (query) {
        url = `https://dummyjson.com/recipes/search?limit=6&skip=${skipCount}&q=${encodeURIComponent(query)}`;
      }
      const { data } = await axios(url);
      setRecipes((prev) => (skipCount === 0 ? data.recipes : [...prev, ...data.recipes]));
      setTotal(data.total);
    } catch (error) {
      if (skipCount === 0) {
        setRecipes([]);
        setTotal(0);
      }
      setErrMsg("Couldn't load recipes. Check your connection and try again.");
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchRecipes(0);
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    const query = new FormData(e.target).get("query").trim();
    setSearchQuery(query);
    fetchRecipes(0, query);
  }

  if (loading) return <Loader />;

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="font-display uppercase text-4xl sm:text-6xl md:text-7xl leading-none mb-8">
        What are we cooking?
      </h1>

      <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mb-12" onSubmit={handleSearch}>
        <input
          type="text"
          name="query"
          aria-label="Search recipes"
          placeholder="Search recipes..."
          className="brutal flex-1 min-w-0 bg-card px-4 py-3 font-bold focus:bg-blue placeholder:text-text/60"
        />
        <button type="submit" className={`${button} bg-accent`}>Search</button>
      </form>

      {errorMsg && (
        <div role="alert" className="brutal bg-accent p-5 mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="font-bold">{errorMsg}</p>
          <button type="button" onClick={() => fetchRecipes(recipes.length, searchQuery)} className={`${button} bg-card`}>
            Try again
          </button>
        </div>
      )}

      {!errorMsg && recipes.length === 0 && (
        <p className="brutal bg-blue p-6 text-center font-bold">{`No results found for '${searchQuery}'`}</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>

      {!errorMsg && recipes.length < total && (
        <div className="text-center mt-12">
          <button type="button" onClick={() => fetchRecipes(recipes.length, searchQuery)} className={`${button} bg-mint`}>
            Load more
          </button>
        </div>
      )}
    </main>
  );
}

export default Home;
