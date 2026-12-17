import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import AppCansat from "./AppCansat";
import { I18nProvider } from "./i18n";
import "./styles.css";
import "./cansat-page.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <I18nProvider>
      <AppCansat />
    </I18nProvider>
  </StrictMode>,
);
