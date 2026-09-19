import { useEffect, useState } from "react";
import { THEMES, type ThemeName } from "./themes";
import { useBroadcastersName } from "../auth/broadcaster";

type CafeConfig = { cafeName: string; cafeTheme: ThemeName };
type StoredConfig = Partial<CafeConfig>;
const CONFIG_VERSION = "1";
const DEFAULT_THEME: ThemeName = "winter";
const defaultCafeName = (broadcasterName: string) =>
  `${broadcasterName}'s Cat Cafe`;

function readStoredConfig(): StoredConfig {
  const config = Twitch.ext.configuration.broadcaster;
  if (!config) return { cafeTheme: DEFAULT_THEME };
  try {
    const parsed = JSON.parse(config.content);
    return {
      cafeName:
        typeof parsed.cafeName === "string" ? parsed.cafeName : undefined,
      cafeTheme: Object.keys(THEMES).includes(parsed.cafeTheme)
        ? parsed.cafeTheme
        : DEFAULT_THEME,
    };
  } catch {
    return {
      cafeTheme: DEFAULT_THEME,
    };
  }
}

export function writeConfig(content: CafeConfig) {
  Twitch.ext.configuration.set(
    "broadcaster",
    CONFIG_VERSION,
    JSON.stringify(content),
  );
}

function useStoredConfig() {
  const [config, setConfig] = useState<StoredConfig>(readStoredConfig);
  useEffect(() => {
    Twitch.ext.configuration.onChanged(() => setConfig(readStoredConfig()));
    setConfig(readStoredConfig());
  }, []);
  return config;
}

export function useCafeConfig(): CafeConfig {
  const stored = useStoredConfig();
  const { name, fetched } = useBroadcastersName();
  const fallbackName = fetched ? defaultCafeName(name) : "Cat Cafe";
  return {
    cafeName: stored.cafeName || fallbackName,
    cafeTheme: stored.cafeTheme || DEFAULT_THEME,
  };
}
