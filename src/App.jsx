import { useState, useEffect } from "react";
import "./App.css";
import Status from "./components/Status";

function App() {

  const [status, setStatus] = useState(() => {
    return localStorage.getItem("status") || "Offline";
  });

const toggleStatus = () => {
    if (status === "Offline") {
      setStatus("Online");
    } else {
      setStatus("Offline");
    }
  };  

  useEffect(() => {
    console.log("Status changed:", status);
  }, [status]);

  useEffect(() => {
    localStorage.setItem("status", status);
  }, [status]);

  return (
    <div className="container">
      <h1>Profile Status Toggle App</h1>

      {}
      <Status status={status} />

      <label className="toggle-switch">
        <input type="checkbox" checked={status === "Online"} onChange={toggleStatus} />
        <span className="slider round">
       </span>
      </label>
    </div>
  );
}

export default App;