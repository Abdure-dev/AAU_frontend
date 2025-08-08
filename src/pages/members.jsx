import Layout from "../components/layout";

function MembersPage() {
  return (
    <Layout>
      <h2 className="text-2xl font-bold mb-4">👤 Members</h2>
      <p className="text-gray-600 mb-6">
        Manage registered library members from this section.
      </p>

      <div className="bg-white border rounded-lg p-4 shadow-sm">
        <p className="text-gray-500 text-sm">
          🚧 Member management features coming soon...
        </p>
      </div>
    </Layout>
  );
}

export default MembersPage;
