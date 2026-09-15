import { Route, Routes } from "react-router-dom";
import "./App.css";
import PanelView from "./panel/panel";
import ConfigView from "./config/config";

function App() {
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
