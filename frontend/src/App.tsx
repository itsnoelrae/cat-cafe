import { Route, Routes } from "react-router-dom";
import "./App.css";
import PanelView from "./panel/panel";
import ConfigView from "./config/config";
import { useEffect, useState } from "react";

function App() {
  const [authData, setAuthData] =
    useState<window.Twitch.ext.AuthorizedOptions | null>(null);
  useEffect(() => {
    window.Twitch.ext.onAuthorized((auth) => {
      console.log("Twitch authorized successfully:", auth.channelId);
      setAuthData(auth);
    });
  }, []);

  if (!authData) {
    return (
      <div style={{ color: "white", padding: "10px" }}>
        Loading Twitch Extension...
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/panel" element={<PanelView />} />
      <Route path="/config" element={<ConfigView />} />
      <Route path="/obs" element={<div>OBSView</div>} />
      <Route path="/live-config" element={<div>LiveConfigView</div>} />
      <Route path="/" element={<div></div>} />
    </Routes>
  );
}

export default App;
