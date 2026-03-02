import { useState } from "react";
import API from "../services/api";

function EventSimulator() {
  const [formData, setFormData] = useState({
    title: "",
    message: "",
    source: ""
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await API.post("/notifications", formData);
      setResult(res.data);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-4">Event Simulator</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="title"
            placeholder="Event Title"
            className="border p-2 rounded"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Event Message"
            className="border p-2 rounded"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="source"
            placeholder="Source (e.g. Bank, Amazon)"
            className="border p-2 rounded"
            value={formData.source}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="bg-blue-600 text-white p-2 rounded"
          >
            {loading ? "Processing..." : "Submit Event"}
          </button>
        </form>

        {result && (
          <div className="mt-6 p-4 bg-gray-100 rounded">
            <h3 className="font-semibold mb-2">Classification Result</h3>
            <p><strong>Priority Score:</strong> {result.priorityScore}</p>
            <p><strong>Status:</strong> {result.status}</p>
            <p><strong>ID:</strong> {result._id}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default EventSimulator;