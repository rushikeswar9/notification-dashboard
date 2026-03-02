import { useEffect, useState } from "react";
import API from "../services/api";

function LaterQueue() {
  const [laterItems, setLaterItems] = useState([]);

  const fetchLater = async () => {
    try {
      const res = await API.get("/notifications/later");
      setLaterItems(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchLater();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-4">LATER Queue</h2>

        {laterItems.length === 0 ? (
          <p>No deferred events.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b">
                  <th className="py-2">Title</th>
                  <th>Score</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {laterItems.map((item) => (
                  <tr key={item._id} className="border-b">
                    <td className="py-2">{item.title}</td>
                    <td>{item.priorityScore}</td>
                    <td className="text-yellow-600 font-semibold">
                      {item.status}
                    </td>
                    <td>
                      {new Date(item.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default LaterQueue;