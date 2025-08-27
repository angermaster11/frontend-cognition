import { useEffect, useState } from "react";
import { api } from "../src/api";
import { Link } from "react-router-dom";

export default function Home() {
  const [problems, setProblems] = useState([]);

  useEffect(() => {
    api.get("/problems").then((res) => setProblems(res.data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">📘 Coding Problems</h1>
      <div className="space-y-3">
        {problems.map((prob) => (
          <Link to={`/problems/${prob.id}`} key={prob.id}>
            <div className="p-4 rounded-xl border shadow hover:bg-gray-50 transition">
              <div className="text-xl font-semibold">{prob.title}</div>
              <div className="text-sm text-gray-600">{prob.difficulty} • {prob.category}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
