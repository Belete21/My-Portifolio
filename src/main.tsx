import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// Non-null assertion (!) ensures #root exists
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <div className="min-h-screen font-sans bg-gradient-to-br from-cyan-50 to-green-50 text-gray-800">
      <App />
    </div>
  </React.StrictMode>
);
