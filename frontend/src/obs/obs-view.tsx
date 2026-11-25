import "../index.css";
import { createRoot } from "react-dom/client";
import Comic from "./comic";

export default function ObsView() {
  return (
    <Comic
      toy="laser"
      cat={{
        id: "1",
        broadcasterId: "1",
        userId: undefined,
        species: "cat",
        type: "adopt",
        name: "Test Cat",
        price: 100,
        furColor: "orange",
        eyeColor: "green",
        innerColor: "pink",
        personality: "neutral",
      }}
    />
  );
}

createRoot(document.getElementById("root")!).render(<ObsView />);
