import { useEffect, useState } from "react";
import API from "../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Dashboard() {
  const [data, setData] = useState({
    total: 0,
    high: 0,
    medium: 0,
    low: 0,
  });

  const [recent, setRecent] = useState([]);

  const fetchData = async () => {
    try {
      const analyticsRes = await API.get("/analytics");
      const notificationsRes = await API.get("/notifications");

      setData({
        total: analyticsRes.data.total || 0,
        high: analyticsRes.data.high || 0,
        medium: analyticsRes.data.medium || 0,
        low: analyticsRes.data.low || 0,
      });

      // Show only last 5 notifications
      setRecent(notificationsRes.data.slice(0, 5));

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();

    // 🔥 Auto refresh every 5 seconds
    const interval = setInterval(fetchData, 5000);

    return () => clearInterval(interval);
  }, []);

  const chartData = [
    { name: "High", value: data.high },
    { name: "Medium", value: data.medium },
    { name: "Low", value: data.low },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          Live AI System Dashboard
        </h1>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card title="Total" value={data.total} />
          <Card title="High" value={data.high} color="text-red-500" />
          <Card title="Medium" value={data.medium} color="text-yellow-500" />
          <Card title="Low" value={data.low} color="text-green-500" />
        </div>

        {/* Chart + Activity */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Chart */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold mb-4">
              Priority Distribution
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Activity */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold mb-4">
              Recent Activity
            </h2>

            <div className="space-y-3">
              {recent.map((item) => (
                <div
                  key={item._id}
                  className="p-3 bg-gray-50 rounded border"
                >
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm text-gray-600">
                    Score: {item.priorityScore}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

function Card({ title, value, color = "text-blue-600" }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <p className="text-gray-500">{title}</p>
      <h2 className={`text-2xl font-bold ${color}`}>
        {value}
      </h2>
    </div>
  );
}

export default Dashboard;