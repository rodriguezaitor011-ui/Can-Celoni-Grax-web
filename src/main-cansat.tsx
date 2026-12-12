import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import AppCansat from "./AppCansat";
import "./styles.css";
import "./cansat-page.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppCansat />
  </StrictMode>,
);
