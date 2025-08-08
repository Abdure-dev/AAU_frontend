import { useEffect, useState } from "react";
import api from "../services/api";
import Layout from "../components/layout";

function GenresPage() {
  const [genres, setGenres] = useState([]);
  const [newGenre, setNewGenre] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchGenres();
  }, []);

  const fetchGenres = async () => {
    setLoading(true);
    try {
      const response = await api.get("/genres");
      setGenres(response.data);
    } catch (err) {
      console.error("Failed to fetch genres:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddGenre = async (e) => {
    e.preventDefault();
    if (!newGenre.trim()) return;

    try {
      await api.post("/genres", { name: newGenre.trim() });
      setNewGenre("");
      setMessage("✅ Genre added!");
      fetchGenres();
    } catch (err) {
      console.error("Failed to add genre:", err);
      setMessage("❌ Failed to add genre.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/genres/${id}`);
      setMessage("🗑️ Genre deleted.");
      fetchGenres();
    } catch (err) {
      console.error("Failed to delete genre:", err);
      setMessage("❌ Failed to delete genre.");
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded shadow">
        <h2 className="text-2xl font-bold mb-6">🎭 Genres</h2>

        <form onSubmit={handleAddGenre} className="flex gap-2 mb-6">
          <input
            type="text"
            value={newGenre}
            onChange={(e) => setNewGenre(e.target.value)}
            placeholder="Add new genre"
            className="flex-1 border px-3 py-2 rounded"
            required
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            ➕ Add
          </button>
        </form>

        {message && (
          <p className="mb-4 text-sm text-center text-gray-600">{message}</p>
        )}

        {loading ? (
          <p className="text-center text-gray-500">Loading genres...</p>
        ) : genres.length === 0 ? (
          <p className="text-center text-gray-500">No genres found.</p>
        ) : (
          <ul className="divide-y">
            {genres.map((genre) => (
              <li
                key={genre.id}
                className="flex justify-between items-center py-2"
              >
                <span>{genre.name}</span>
                <button
                  onClick={() => handleDelete(genre.id)}
                  className="text-red-500 hover:underline text-sm"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Layout>
  );
}

export default GenresPage;
