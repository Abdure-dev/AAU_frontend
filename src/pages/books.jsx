import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Layout from "../components/layout";

function Books() {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    const fetchBooks = async () => {
      try {
        const response = await api.get("/books");
        setBooks(response.data);
      } catch (err) {
        console.error("Books fetch error:", err);
        setError("Failed to load books.");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [navigate]);

  return (
    <Layout>
      <div className="max-w-6xl mx-auto mt-10 p-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-blue-700">📚 Books</h1>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            onClick={() => alert("Add Book functionality coming soon!")}
          >
            ➕ Add Book
          </button>
        </div>

        {loading ? (
          <p className="text-gray-500">📡 Loading books...</p>
        ) : error ? (
          <div className="bg-red-100 text-red-700 p-3 rounded">{error}</div>
        ) : books.length === 0 ? (
          <p className="text-gray-500">No books found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border rounded-lg overflow-hidden shadow">
              <thead className="bg-gray-100 text-gray-600 uppercase text-sm">
                <tr>
                  <th className="text-left py-3 px-4 border-b">Title</th>
                  <th className="text-left py-3 px-4 border-b">Author</th>
                  <th className="text-left py-3 px-4 border-b">Year</th>
                  <th className="text-left py-3 px-4 border-b">Available</th>
                  <th className="text-left py-3 px-4 border-b">Genre ID</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => (
                  <tr key={book.id} className="hover:bg-gray-50">
                    <td className="py-3 px-4 border-b">{book.title}</td>
                    <td className="py-3 px-4 border-b">{book.author}</td>
                    <td className="py-3 px-4 border-b">
                      {book.published_year}
                    </td>
                    <td className="py-3 px-4 border-b">
                      {book.available_copies}
                    </td>
                    <td className="py-3 px-4 border-b">{book.genre_id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Books;
