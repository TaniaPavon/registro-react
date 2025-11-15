import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";       // Importa tu componente principal
import "./index.css";          // Importa Tailwind CSS

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />                   {/* El componente principal va aquí */}
  </React.StrictMode>
);
