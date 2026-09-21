interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  accent: string;
  text: string;
}

export const THEMES: Record<string, ThemeColors> = {
  winter: {
    primary: "#678494",
    secondary: "#acc739",
    background: "#ebeff5",
    accent: "#c2b5dc",
    text: "#515d71",
  },
  spring: {
    primary: "#8a0d6d",
    secondary: "#d5f3d7",
    background: "#ebe5f7",
    accent: "#e6aecb",
    text: "#b2638b",
  },
  summer: {
    primary: "#b99057",
    secondary: "#e1cb8a",
    background: "#e9dfaa",
    accent: "#d5af8a",
    text: "#a76b5a",
  },
  autumn: {
    primary: "#999e70",
    secondary: "#ced498",
    background: "#f3ece2",
    accent: "#d4b173",
    text: "#8e6250",
  },
  monochrome: {
    primary: "#686a6e",
    secondary: "#d5d5d5",
    background: "#f5f6f8",
    accent: "#a8abb1",
    text: "#505253",
  },
};

export type ThemeName = keyof typeof THEMES;
export const DEFAULT_THEME: ThemeName = "winter";

export function ThemeProvider({
  theme,
  children,
}: {
  theme: ThemeName | undefined;
  children: React.ReactNode;
}) {
  const colors = THEMES[theme ?? DEFAULT_THEME];
  return (
    <div
      className="text-text contents"
      style={
        {
          "--color-primary": colors.primary,
          "--color-secondary": colors.secondary,
          "--color-background": colors.background,
          "--color-accent": colors.accent,
          "--color-text": colors.text,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
