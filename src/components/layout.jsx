import Sidebar from "./sidebar";

function Layout({ children }) {
  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 p-8 w-full bg-gray-50 min-h-screen">
        {children}
      </main>
    </div>
  );
}

export default Layout;
