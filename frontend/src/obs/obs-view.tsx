import "../index.css";
import { useEffect, useState, useRef } from "react";
import { io, Socket } from "socket.io-client";
import Comic from "./comic";
import { createRoot } from "react-dom/client";

export interface BitsPayload {
  id?: string;
  sku: string;
  amount: number;
  displayName?: string;
  message?: string;
  timestamp?: number;
}

declare global {
  interface Window {
    Twitch?: {
      ext: {
        onAuthorized: (auth: {
          channelId: string;
          token: string;
          userId: string;
        }) => void;
      };
    };
  }
}

interface AssetConfig {
  image: string;
  label: string;
  category: "drink" | "toy";
  accentColor: string;
  badgeText: string;
}

const ASSET_MAP: Record<string, AssetConfig> = {
  coffee: {
    image: "/drink/coffee.png",
    label: "Warm Cafe Coffee",
    category: "drink",
    accentColor: "#f6c177",
    badgeText: "CAFE ORDER",
  },
  yarn: {
    image: "/toy/yarn.png",
    label: "Cozy Yarn Ball",
    category: "toy",
    accentColor: "#eb6f92",
    badgeText: "PLAYTIME",
  },
};

const ALERT_DURATION_MS = 4500;
const EXIT_ANIMATION_MS = 400;

export default function ObsView() {
  const [queue, setQueue] = useState<BitsPayload[]>([]);
  const [currentAlert, setCurrentAlert] = useState<BitsPayload | null>(null);
  const [isExiting, setIsExiting] = useState<boolean>(false);
  const [isConnected, setIsConnected] = useState<boolean>(false);

  const [channelId, setChannelId] = useState<string>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("channelId") || "12345678";
  });

  const showDebug =
    new URLSearchParams(window.location.search).get("debug") === "true";
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (window.Twitch?.ext) {
      window.Twitch.ext.onAuthorized((auth) => {
        if (auth.channelId) {
          setChannelId(auth.channelId);
        }
      });
    }
  }, []);

  useEffect(() => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL || undefined;

    const socket: Socket = io(backendUrl, {
      path: "/socket.io",
      transports: ["websocket", "polling"],
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      console.log(
        `[OBS Overlay] Connected (${socket.id}) -> Joining room: ${channelId}`,
      );
      setIsConnected(true);
      socket.emit("join-broadcaster", channelId);
    });

    socket.on("disconnect", (reason) => {
      console.warn(`[OBS Overlay] Disconnected: ${reason}`);
      setIsConnected(false);
    });

    socket.on("fire-visual", (payload: BitsPayload) => {
      console.log("[OBS Overlay] Queuing visual alert:", payload);
      setQueue((prev) => [
        ...prev,
        {
          ...payload,
          id: payload.id || `${Date.now()}-${Math.random()}`,
        },
      ]);
    });

    return () => {
      socket.disconnect();
    };
  }, [channelId]);

  useEffect(() => {
    if (!currentAlert && queue.length > 0) {
      const [nextAlert, ...remainingQueue] = queue;
      setCurrentAlert(nextAlert);
      setQueue(remainingQueue);
      setIsExiting(false);
    }
  }, [currentAlert, queue]);

  useEffect(() => {
    if (!currentAlert) return;

    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, ALERT_DURATION_MS - EXIT_ANIMATION_MS);

    const clearTimer = setTimeout(() => {
      setCurrentAlert(null);
      setIsExiting(false);
    }, ALERT_DURATION_MS);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(clearTimer);
    };
  }, [currentAlert]);

  const asset: AssetConfig = currentAlert
    ? (ASSET_MAP[currentAlert.sku] ?? {
        image: "/toy/yarn.png",
        label: "Special Cat Treat",
        category: "toy",
        accentColor: "#c4a7e7",
        badgeText: "SPECIAL GIFT",
      })
    : ASSET_MAP.yarn;

  return (
    <div className="relative w-screen h-screen overflow-hidden pointer-events-none select-none font-sans">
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

      <style>{`
        @keyframes alertEnter {
          0% {
            opacity: 0;
            transform: translate(-50%, -30px) scale(0.85);
          }
          60% {
            opacity: 1;
            transform: translate(-50%, 6px) scale(1.03);
          }
          100% {
            opacity: 1;
            transform: translate(-50%, 0) scale(1);
          }
        }
        @keyframes alertExit {
          0% {
            opacity: 1;
            transform: translate(-50%, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -25px) scale(0.9);
          }
        }
        @keyframes floatBounce {
          0%, 100% {
            transform: translateY(0px) rotate(-3deg);
          }
          50% {
            transform: translateY(-10px) rotate(4deg);
          }
        }
        @keyframes progressShrink {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>

      {showDebug && (
        <div
          style={{
            position: "fixed",
            bottom: "16px",
            right: "16px",
            backgroundColor: "rgba(25, 23, 36, 0.85)",
            border: `1px solid ${isConnected ? "#9ccfd8" : "#eb6f92"}`,
            color: "#e0def4",
            padding: "6px 12px",
            borderRadius: "9999px",
            fontSize: "12px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              backgroundColor: isConnected ? "#9ccfd8" : "#eb6f92",
            }}
          />
          <span>
            Room: <strong>{channelId}</strong> | Queue:{" "}
            <strong>{queue.length}</strong>
          </span>
        </div>
      )}

      {currentAlert && (
        <div
          key={currentAlert.id}
          style={{
            position: "absolute",
            top: "14%",
            left: "50%",
            transform: "translateX(-50%)",
            animation: `${
              isExiting
                ? `alertExit ${EXIT_ANIMATION_MS}ms ease-in forwards`
                : "alertEnter 500ms cubic-bezier(0.22, 1, 0.36, 1) forwards"
            }`,
            backgroundColor: "rgba(25, 23, 36, 0.94)",
            border: `2px solid ${asset.accentColor}`,
            borderRadius: "20px",
            padding: "24px 36px 28px",
            color: "#e0def4",
            textAlign: "center",
            boxShadow: `0 14px 40px rgba(0, 0, 0, 0.65), 0 0 24px ${asset.accentColor}33`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "14px",
            minWidth: "320px",
            maxWidth: "440px",
            overflow: "hidden",
          }}
        >
          <span
            style={{
              backgroundColor: `${asset.accentColor}22`,
              color: asset.accentColor,
              border: `1px solid ${asset.accentColor}66`,
              fontSize: "11px",
              fontWeight: 800,
              letterSpacing: "0.12em",
              padding: "3px 12px",
              borderRadius: "9999px",
            }}
          >
            {asset.badgeText}
          </span>

          <div
            style={{
              position: "relative",
              width: "112px",
              height: "112px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              animation: "floatBounce 2.4s ease-in-out infinite",
            }}
          >
            <img
              src={asset.image}
              alt={asset.label}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                filter: "drop-shadow(0 8px 16px rgba(0, 0, 0, 0.5))",
              }}
            />
          </div>

          <div>
            <h2
              style={{
                margin: "0 0 6px 0",
                color: asset.accentColor,
                fontSize: "24px",
                fontWeight: 800,
                letterSpacing: "-0.01em",
              }}
            >
              {asset.label}!
            </h2>

            <p style={{ margin: 0, fontSize: "16px", lineHeight: 1.4 }}>
              <strong style={{ color: "#ffffff" }}>
                {currentAlert.displayName || "Anonymous"}
              </strong>{" "}
              cheered{" "}
              <span
                style={{
                  color: asset.accentColor,
                  fontWeight: 800,
                }}
              >
                {currentAlert.amount} Bits
              </span>
            </p>

            {currentAlert.message && (
              <p
                style={{
                  margin: "10px 0 0 0",
                  padding: "8px 14px",
                  backgroundColor: "rgba(38, 35, 58, 0.75)",
                  borderRadius: "10px",
                  fontSize: "14px",
                  fontStyle: "italic",
                  color: "#c4a7e7",
                }}
              >
                "{currentAlert.message}"
              </p>
            )}
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              height: "4px",
              backgroundColor: asset.accentColor,
              animation: `progressShrink ${ALERT_DURATION_MS}ms linear forwards`,
            }}
          />
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<ObsView />);
