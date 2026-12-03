import React from "react";
import ReactDOM from "react-dom/client";
import { applyBrand } from "./brands";
import App from "./App";
import "./index.css";

applyBrand();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
