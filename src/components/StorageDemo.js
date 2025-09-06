import React, { useState, useEffect } from "react";
import "./StorageDemo.css";

function StorageDemo() {
  // ---- LocalStorage Counter ----
  const [count, setCount] = useState(() => {
    // Get from localStorage or default 0
    const saved = localStorage.getItem("counter");
    return saved ? Number(saved) : 0;
  });

  useEffect(() => {
    localStorage.setItem("counter", count);
  }, [count]);

  // ---- SessionStorage Form ----
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    // Load session values if exist
    const savedEmail = sessionStorage.getItem("email");
    const savedPassword = sessionStorage.getItem("password");
    if (savedEmail) setEmail(savedEmail);
    if (savedPassword) setPassword(savedPassword);
  }, []);

  const handleSave = () => {
    sessionStorage.setItem("email", email);
    sessionStorage.setItem("password", password);
    alert("Saved in session storage (will clear after tab close)!");
  };

  return (
    <div style={{ marginTop: "20px" }}>
      {/* Counter */}
      <div style={{ marginBottom: "30px" }}>
        <h2>LocalStorage Counter</h2>
        <p>Value persists after tab/browser close.</p>
        <h3>{count}</h3>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)} style={{ marginLeft: "10px" }}>
          Decrement
        </button>
        <button onClick={() => setCount(0)} style={{ marginLeft: "10px" }}>
          Reset
        </button>
      </div>

      {/* Session Storage Form */}
      <div>
        <h2>SessionStorage Form</h2>
        <p>Data clears when tab is closed.</p>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ display: "block", marginBottom: "10px", padding: "5px" }}
        />
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ display: "block", marginBottom: "10px", padding: "5px" }}
        />
        <button onClick={handleSave}>Save to Session Storage</button>
      </div>
    </div>
  );
}

export default StorageDemo;
