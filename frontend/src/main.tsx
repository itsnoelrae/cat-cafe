import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter, Routes, Route } from "react-router-dom";

import "./index.css";
import PanelView from "./panel/panel.tsx";
import ConfigView from "./config/config.tsx";

const urlParams = new URLSearchParams(window.location.search);
const twitchAnchor = urlParams.get("anchor"); // panel or config
const initialPath = twitchAnchor === "config" ? "/config" : "/";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MemoryRouter initialEntries={[initialPath]}>
      <Routes>
        <Route path="/" element={<PanelView />} />
        <Route path="/config" element={<ConfigView />} />
      </Routes>
    </MemoryRouter>
  </StrictMode>,
);
