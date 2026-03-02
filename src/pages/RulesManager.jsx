import { useEffect, useState } from "react";
import API from "../services/api";

function RulesManager() {
  const [rules, setRules] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    keyword: "",
    priorityBoost: ""
  });
  const [editingId, setEditingId] = useState(null);

  const fetchRules = async () => {
    const res = await API.get("/rules");
    setRules(res.data);
  };

  useEffect(() => {
    fetchRules();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await API.put(`/rules/${editingId}`, formData);
      setEditingId(null);
    } else {
      await API.post("/rules", formData);
    }

    setFormData({ name: "", keyword: "", priorityBoost: "" });
    fetchRules();
  };

  const handleEdit = (rule) => {
    setFormData({
      name: rule.name,
      keyword: rule.keyword,
      priorityBoost: rule.priorityBoost
    });
    setEditingId(rule._id);
  };

  const handleDelete = async (id) => {
    await API.delete(`/rules/${id}`);
    fetchRules();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-4">Rules Manager</h2>

        {/* Rule Form */}
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 mb-6">
          <input
            type="text"
            name="name"
            placeholder="Rule Name"
            value={formData.name}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />

          <input
            type="text"
            name="keyword"
            placeholder="Keyword"
            value={formData.keyword}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />

          <input
            type="number"
            name="priorityBoost"
            placeholder="Priority Boost"
            value={formData.priorityBoost}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 rounded"
          >
            {editingId ? "Update" : "Add"}
          </button>
        </form>

        {/* Rules Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b">
                <th className="py-2">Name</th>
                <th>Keyword</th>
                <th>Boost</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rules.map((rule) => (
                <tr key={rule._id} className="border-b">
                  <td className="py-2">{rule.name}</td>
                  <td>{rule.keyword}</td>
                  <td>{rule.priorityBoost}</td>
                  <td className="flex gap-2">
                    <button
                      onClick={() => handleEdit(rule)}
                      className="bg-yellow-400 px-2 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(rule._id)}
                      className="bg-red-500 text-white px-2 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default RulesManager;