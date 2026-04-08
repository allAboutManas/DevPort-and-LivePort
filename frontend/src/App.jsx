import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("idle");

  const API_URL = import.meta.env.VITE_API_URL;

  const getData = async () => {
    setStatus("loading");
    try {
      const res = await axios.get(`${API_URL}/`);
      setData(res.data);
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Backend Monitor</h2>

        <div className="info">
          <p><strong>Environment:</strong> {import.meta.env.MODE}</p>
          <p><strong>API:</strong> {API_URL}</p>
        </div>

        <button onClick={getData}>
          {status === "loading" ? "Fetching..." : "Fetch Data"}
        </button>

        <div className="status">
          {status === "idle" && <p>Click button to fetch data</p>}
          {status === "loading" && <p>⏳ Loading...</p>}
          {status === "error" && <p className="error">❌ Error fetching data</p>}
          {status === "success" && (
            <pre>{JSON.stringify(data, null, 2)}</pre>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;