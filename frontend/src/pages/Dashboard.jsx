import { useState, useEffect } from "react";
import axios from "axios";

export default function Dashboard() {
  const [text, setText] = useState("");
  const [output, setOutput] = useState("");
  const [credits, setCredits] = useState(0);

  const token = localStorage.getItem("token");

  const fetchCredits = async () => {
    const res = await axios.get("http://localhost:5000/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setCredits(res.data.user.credits);
  };

  useEffect(() => { fetchCredits(); }, []);

  const generate = async (type) => {
    if (credits <= 0) return alert("No credits left. Upgrade to premium.");
    const res = await axios.post("http://localhost:5000/api/rewrite", { text, type }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setOutput(res.data.result);
    setCredits(res.data.credits);
  };

  const upgrade = async () => {
    const res = await axios.post("http://localhost:5000/api/payment/upgrade", {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert(res.data.msg);
    setCredits(res.data.user.credits);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">AI Content Generator</h1>
      <p className="mb-2">Credits: {credits}</p>
      <textarea
        rows="6"
        className="border p-3 w-full rounded"
        placeholder="Enter text..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="flex gap-3 mt-3">
        <button onClick={() => generate("rewrite")} className="bg-blue-500 text-white px-3 py-2 rounded">Rewrite</button>
        <button onClick={() => generate("title")} className="bg-green-500 text-white px-3 py-2 rounded">SEO Title</button>
        <button onClick={() => generate("meta")} className="bg-purple-500 text-white px-3 py-2 rounded">Meta Description</button>
        <button onClick={upgrade} className="bg-yellow-500 text-white px-3 py-2 rounded">Upgrade to Premium</button>
      </div>
      <div className="mt-5 border p-3 bg-gray-50 rounded">{output}</div>
    </div>
  );
}
