import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/lobster-two/700-italic.css";
import "@fontsource/lobster-two/400-italic.css";
import "@fontsource/dancing-script/500.css";
import "@fontsource/dancing-script/700.css";
import "@fontsource/quicksand/600.css";
import "./styles.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
