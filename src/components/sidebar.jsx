import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const navItems = [
    { path: "/dashboard", label: "📊 Dashboard" },
    { path: "/books", label: "📚 Books" },
    { path: "/members", label: "👥 Members" },
    { path: "/genres", label: "🏷️ Genres" },
    { path: "/staff", label: "🧑‍💼 Staff" },
    { path: "/borrow", label: "📖 Borrow" },
    { path: "/return", label: "↩️ Return" },
  ];

  return (
    <div className="min-h-screen w-64 bg-white border-r shadow-sm fixed left-0 top-0 p-6">
      <h2 className="text-xl font-bold mb-6 text-blue-600">Library Manager</h2>
      <nav className="flex flex-col gap-3">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-lg ${
                isActive
                  ? "bg-blue-100 text-blue-700 font-semibold"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={handleLogout}
        className="mt-10 text-sm text-red-500 hover:underline"
      >
        🚪 Logout
      </button>
    </div>
  );
}

export default Sidebar;
