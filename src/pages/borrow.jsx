import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Layout from "../components/layout";

function BorrowPage() {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [members, setMembers] = useState([]);
  const [selectedBook, setSelectedBook] = useState("");
  const [selectedMember, setSelectedMember] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchData = async () => {
      try {
        const [booksRes, membersRes] = await Promise.all([
          api.get("/books"),
          api.get("/members"),
        ]);
        setBooks(booksRes.data);
        setMembers(membersRes.data);
      } catch (error) {
        console.error("Error fetching books or members:", error);
      }
    };

    fetchData();
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedBook || !selectedMember) return;

    setLoading(true);
    setMessage("");

    try {
      await api.post("/borrows", {
        book_id: selectedBook,
        member_id: selectedMember,
      });
      setMessage("✅ Book successfully borrowed!");
      setSelectedBook("");
      setSelectedMember("");
    } catch (error) {
      console.error("Borrowing failed:", error);
      setMessage("❌ Failed to borrow book.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded shadow">
        <h1 className="text-2xl font-bold mb-6">🔄 Borrow Book</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Select Book
            </label>
            <select
              value={selectedBook}
              onChange={(e) => setSelectedBook(e.target.value)}
              className="w-full border px-3 py-2 rounded"
              required
            >
              <option value="">-- Choose a Book --</option>
              {books.map((book) => (
                <option key={book.id} value={book.id}>
                  {book.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Select Member
            </label>
            <select
              value={selectedMember}
              onChange={(e) => setSelectedMember(e.target.value)}
              className="w-full border px-3 py-2 rounded"
              required
            >
              <option value="">-- Choose a Member --</option>
              {members.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            {loading ? "Processing..." : "Borrow Book"}
          </button>

          {message && (
            <p className="text-center text-sm mt-3 text-gray-700">{message}</p>
          )}
        </form>
      </div>
    </Layout>
  );
}

export default BorrowPage;
