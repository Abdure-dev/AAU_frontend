import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Layout from "../components/layout"; // ✅ Import Layout

function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    const fetchStats = async () => {
      try {
        const response = await api.get("/dashboard");
        setStats(response.data);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        setError("Failed to load dashboard data.");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [navigate]);

  if (loading) {
    return (
      <Layout>
        <p className="text-center text-gray-500 mt-10">
          📡 Loading dashboard...
        </p>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="max-w-md mx-auto mt-10 bg-red-100 text-red-700 p-4 rounded shadow text-center">
          {error}
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto mt-10 p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-blue-700">📊 Dashboard</h1>
            <p className="text-gray-500">Welcome to the Library Manager</p>
          </div>
          <button
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/login");
            }}
            className="text-sm text-red-500 hover:underline"
          >
            🚪 Logout
          </button>
        </div>

        {/* Stat Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard label="📚 Books" value={stats.totalBooks || 0} />
          <StatCard label="👤 Members" value={stats.totalMembers || 0} />
          <StatCard label="📖 Borrows" value={stats.activeBorrows || 0} />
          <StatCard label="⏰ Overdue" value={stats.overdueBooks || 0} />
        </div>

        {/* Quick Actions */}
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <ActionCard
            label="📕 Manage Books"
            onClick={() => navigate("/books")}
          />
          <ActionCard
            label="👥 Manage Members"
            onClick={() => navigate("/members")}
          />
          <ActionCard
            label="🏷️ Manage Genres"
            onClick={() => navigate("/genres")}
          />
          <ActionCard
            label="🛠️ Manage Staff"
            onClick={() => navigate("/staff")}
          />
          <ActionCard
            label="➕ Borrow Book"
            onClick={() => navigate("/borrows")}
          />
          <ActionCard
            label="📥 Return Book"
            onClick={() => navigate("/returns")}
          />
        </div>
      </div>
    </Layout>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 border text-center hover:shadow-lg transition">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-bold text-blue-600">{value}</p>
    </div>
  );
}

function ActionCard({ label, onClick }) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer bg-gray-100 hover:bg-blue-100 transition p-4 rounded-lg border text-center shadow"
    >
      <p className="font-medium text-gray-700">{label}</p>
    </div>
  );
}

export default Dashboard;
